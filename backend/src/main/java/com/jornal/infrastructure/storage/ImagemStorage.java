package com.jornal.infrastructure.storage;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

@Service
public class ImagemStorage {

    private final String bucketNome;
    private final String urlBase;
    private final String serviceRoleKey;
    private final HttpClient httpClient;

    public ImagemStorage(
            @Value("${storage.bucket:images}") String bucketNome,
            @Value("${storage.url-base:https://supabase-url.com}") String urlBase,
            @Value("${storage.service-role-key:}") String serviceRoleKey) {
        this.bucketNome = bucketNome;
        this.urlBase = urlBase;
        this.serviceRoleKey = serviceRoleKey;
        this.httpClient = HttpClient.newHttpClient();
    }

    public String upload(InputStream imagem, String extensao) {
        return upload(imagem, extensao, bucketNome);
    }

    public String upload(InputStream imagem, String extensao, String bucketNome) {
        if (serviceRoleKey == null || serviceRoleKey.isBlank()) {
            throw new IllegalStateException("Supabase service role key não está configurada. Defina storage.service-role-key em application.properties ou variáveis de ambiente.");
        }

        try {
            String chave = UUID.randomUUID() + "." + extensao;
            byte[] fileBytes = imagem.readAllBytes();
            String boundary = "----SupabaseBoundary" + UUID.randomUUID();
            byte[] requestBody = buildMultipartBody(fileBytes, boundary, chave);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(String.format("%s/storage/v1/object/%s?x-upsert=true", urlBase, bucketNome)))
                    .header("Authorization", "Bearer " + serviceRoleKey)
                    .header("Content-Type", "multipart/form-data; boundary=" + boundary)
                    .POST(HttpRequest.BodyPublishers.ofByteArray(requestBody))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() >= 400) {
                throw new RuntimeException("Falha no upload de imagem para o Supabase Storage: " + response.statusCode() + " - " + response.body());
            }

            return String.format("%s/storage/v1/object/public/%s/%s", urlBase, bucketNome, chave);
        } catch (IOException | InterruptedException ex) {
            if (ex instanceof InterruptedException) {
                Thread.currentThread().interrupt();
            }
            throw new RuntimeException("Erro ao enviar imagem para o Supabase Storage", ex);
        }
    }

    private byte[] buildMultipartBody(byte[] fileBytes, String boundary, String filename) throws IOException {
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        String lineBreak = "\r\n";

        output.write(("--" + boundary + lineBreak).getBytes(StandardCharsets.UTF_8));
        output.write(("Content-Disposition: form-data; name=\"file\"; filename=\"" + filename + "\"" + lineBreak).getBytes(StandardCharsets.UTF_8));
        output.write(("Content-Type: application/octet-stream" + lineBreak + lineBreak).getBytes(StandardCharsets.UTF_8));
        output.write(fileBytes);
        output.write(lineBreak.getBytes(StandardCharsets.UTF_8));
        output.write(("--" + boundary + "--" + lineBreak).getBytes(StandardCharsets.UTF_8));

        return output.toByteArray();
    }

    public void remover(String urlImagem) {
        if (urlImagem == null || urlImagem.isEmpty()) return;
        if (serviceRoleKey == null || serviceRoleKey.isBlank()) return;

        String prefix = String.format("%s/storage/v1/object/public/%s/", urlBase, bucketNome);
        String chave = urlImagem.startsWith(prefix) ? urlImagem.substring(prefix.length()) : urlImagem;
        if (chave.isBlank()) return;

        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(String.format("%s/storage/v1/object/%s/%s", urlBase, bucketNome, chave)))
                    .header("Authorization", "Bearer " + serviceRoleKey)
                    .DELETE()
                    .build();
            httpClient.send(request, HttpResponse.BodyHandlers.discarding());
        } catch (IOException | InterruptedException ex) {
            if (ex instanceof InterruptedException) {
                Thread.currentThread().interrupt();
            }
        }
    }

    public String gerarUrlPublica(String chave) {
        return String.format("%s/storage/v1/object/public/%s/%s", urlBase, bucketNome, chave);
    }
}
