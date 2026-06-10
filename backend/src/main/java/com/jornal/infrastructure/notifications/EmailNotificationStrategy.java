package com.jornal.infrastructure.notifications;

import com.jornal.domain.interfaces.INotificationStrategy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;

@Component
public class EmailNotificationStrategy implements INotificationStrategy {
    private static final Logger logger = LoggerFactory.getLogger(EmailNotificationStrategy.class);
    private final JavaMailSender mailSender;

    public EmailNotificationStrategy(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Override
    public void sendNotification(String target, String message) {
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setTo(target);
            mail.setSubject("Notificação do Jornal Universitário");
            mail.setText(message);

            mailSender.send(mail);
            logger.info("[EMAIL] E-mail enviado com sucesso para {}", target);
        } catch (Exception e) {
            logger.error("[EMAIL] Falha ao enviar e-mail real. Verifique as configurações de SMTP. Erro: {}", e.getMessage());
            logger.info("[SIMULAÇÃO] Mensagem que seria enviada para {}: {}", target, message);
        }
    }

    @Override
    public String getMethodName() {
        return "EMAIL";
    }
}
