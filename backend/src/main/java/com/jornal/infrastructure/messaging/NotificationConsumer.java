package com.jornal.infrastructure.messaging;

import com.jornal.domain.events.ArtigoPublicadoEvent;
import com.jornal.domain.interfaces.INotificationStrategy;
import com.jornal.infrastructure.notifications.NotificationFactory;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class NotificationConsumer {
    private static final Logger logger = LoggerFactory.getLogger(NotificationConsumer.class);
    private final NotificationFactory notificationFactory;

    public NotificationConsumer(NotificationFactory notificationFactory) {
        this.notificationFactory = notificationFactory;
    }

    @RabbitListener(queues = RabbitMQConfig.QUEUE)
    public void handleNotification(ArtigoPublicadoEvent event) {
        logger.info("Sessão Mensageria -> Recebido evento de publicação do artigo: {}", event.getTitulo());

        // Aqui usamos a Strategy + Factory que implementamos anteriormente
        // O Consumer agora é quem decide qual estratégia usar
        INotificationStrategy strategy = notificationFactory.getStrategy("EMAIL");
        strategy.sendNotification(
                event.getUsuarioEmail(),
                "Seu artigo '" + event.getTitulo() + "' foi publicado com sucesso!"
        );
    }
}
