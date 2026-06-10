package com.jornal.infrastructure.notifications;

import com.jornal.domain.interfaces.INotificationStrategy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component
public class SmsNotificationStrategy implements INotificationStrategy {
    private static final Logger logger = LoggerFactory.getLogger(SmsNotificationStrategy.class);

    @Override
    public void sendNotification(String target, String message) {
        // Simulação de envio de SMS
        logger.info("[SMS] Enviando notificação para {}: {}", target, message);
    }

    @Override
    public String getMethodName() {
        return "SMS";
    }
}
