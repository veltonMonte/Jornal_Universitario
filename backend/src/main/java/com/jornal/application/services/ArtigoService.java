package com.jornal.application.services;

import com.jornal.application.Dtos.ArtigoRequest;
import com.jornal.application.Dtos.ArtigoResponse;
import com.jornal.domain.entities.Artigo;
import com.jornal.domain.entities.Categoria;
import com.jornal.domain.entities.Usuario;
import com.jornal.domain.events.ArtigoPublicadoEvent;
import com.jornal.domain.interfaces.IArtigoRepository;
import com.jornal.domain.interfaces.ICategoriaRepository;
import com.jornal.infrastructure.storage.ImagemStorage;
import com.jornal.domain.valueobjects.StatusArtigo;
import com.jornal.infrastructure.messaging.NotificationProducer;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ArtigoService {

    private final IArtigoRepository artigoRepository;
    private final UsuarioService usuarioService;
    private final ICategoriaRepository categoriaRepository;
    private final NotificationProducer notificationProducer;
    private final ImagemStorage imagemStorage;

    public ArtigoService(IArtigoRepository artigoRepository,
                         UsuarioService usuarioService,
                         ICategoriaRepository categoriaRepository,
                         NotificationProducer notificationProducer,
                         ImagemStorage imagemStorage) {
        this.artigoRepository = artigoRepository;
        this.usuarioService = usuarioService;
        this.categoriaRepository = categoriaRepository;
        this.notificationProducer = notificationProducer;
        this.imagemStorage = imagemStorage;
    }

    public ArtigoResponse criar(ArtigoRequest req) {
        Usuario usuario = usuarioService.encontrar(req.getUsuarioId());
        Categoria categoria = categoriaRepository.findById(req.getCategoriaId())
                .orElseThrow(() -> new IllegalArgumentException("Categoria não encontrada: " + req.getCategoriaId()));
        Artigo artigo = new Artigo(req.getTitulo(), req.getConteudo(), usuario, categoria);
        artigo.setSlug(gerarSlugUnico(artigo.getSlug()));
        artigo.setSubtitulo(req.getSubtitulo());
        artigo.setTags(req.getTags());
        artigo.setImagemCapa(req.getImagemCapa());

        if (req.getStatus() == StatusArtigo.PUBLICADO) {
            artigo.publicar();
        } else if (req.getStatus() == StatusArtigo.REVISAO) {
            artigo.enviarParaRevisao();
        } else if (req.getStatus() == StatusArtigo.ARQUIVADO) {
            artigo.arquivar();
        }

        return ArtigoResponse.de(artigoRepository.save(artigo));
    }

    public ArtigoResponse buscarPorId(UUID id) {
        return ArtigoResponse.de(encontrar(id));
    }

    public List<ArtigoResponse> listarPublicados() {
        return artigoRepository.findByStatus(StatusArtigo.PUBLICADO).stream()
                .map(ArtigoResponse::de)
                .collect(Collectors.toList());
    }

    public List<ArtigoResponse> listarPorUniversidade(UUID universidadeId) {
        return artigoRepository.findByUsuarioUniversidadeId(universidadeId).stream()
                .map(ArtigoResponse::de)
                .collect(Collectors.toList());
    }

    public List<ArtigoResponse> listarPorUsuario(UUID usuarioId) {
        return artigoRepository.findByUsuarioId(usuarioId).stream()
                .map(ArtigoResponse::de)
                .collect(Collectors.toList());
    }

    public ArtigoResponse publicar(UUID id) {
        Artigo artigo = encontrar(id);
        artigo.publicar();

        // Implementação de Mensageria Assíncrona (Saga/Event-Driven)
        // Agora não chamamos a notificação diretamente, enviamos um evento para a fila
        ArtigoPublicadoEvent event = new ArtigoPublicadoEvent(
                artigo.getId().toString(),
                artigo.getTitulo(),
                artigo.getUsuario().getEmail()
        );
        notificationProducer.enviarParaFila(event);

        return ArtigoResponse.de(artigoRepository.save(artigo));
    }

    public ArtigoResponse atualizar(UUID id, ArtigoRequest req) {
        Artigo artigo = encontrar(id);
        artigo.setTitulo(req.getTitulo());
        artigo.setSubtitulo(req.getSubtitulo());
        artigo.setConteudo(req.getConteudo());
        artigo.setTags(req.getTags());

        if (!artigo.getTitulo().equals(req.getTitulo())) {
            artigo.setSlug(gerarSlugUnico(Artigo.gerarSlug(req.getTitulo())));
        }

        if (req.getStatus() == StatusArtigo.PUBLICADO) {
            artigo.publicar();
        } else if (req.getStatus() == StatusArtigo.REVISAO) {
            artigo.enviarParaRevisao();
        } else if (req.getStatus() == StatusArtigo.ARQUIVADO) {
            artigo.arquivar();
        } else if (req.getStatus() == StatusArtigo.RASCUNHO) {
            artigo.voltarParaRascunho();
        }

        return ArtigoResponse.de(artigoRepository.save(artigo));
    }

    private String gerarSlugUnico(String slugBase) {
        String slug = slugBase;
        int contador = 1;
        while (artigoRepository.findBySlug(slug).isPresent()) {
            slug = String.format("%s-%d", slugBase, contador++);
        }
        return slug;
    }

    public void remover(UUID id) {
        Artigo artigo = encontrar(id);
        imagemStorage.remover(artigo.getImagemCapa());
        artigoRepository.deleteById(id);
    }

    public Artigo encontrar(UUID id) {
        return artigoRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Artigo não encontrado: " + id));
    }
}