package com.jornal.infrastructure.messaging;

import com.jornal.domain.events.ArtigoPublicadoEvent;
import org.springframework.amqp.AmqpConnectException;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class NotificationProducer {

    private final RabbitTemplate rabbitTemplate;

    public NotificationProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void enviarParaFila(ArtigoPublicadoEvent event) {
        try {
            rabbitTemplate.convertAndSend(
                    RabbitMQConfig.EXCHANGE,
                    RabbitMQConfig.ROUTING_KEY,
                    event
            );
        } catch (AmqpConnectException ex) {
            // RabbitMQ não está disponível; continuar sem falhar o publish
            System.err.println("[Aviso] RabbitMQ indisponível, evento de publicação será ignorado: " + ex.getMessage());
        }
    }
}
