package com.jornal.infrastructure.notifications;

import com.jornal.domain.interfaces.INotificationStrategy;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
public class NotificationFactory {

    private final Map<String, INotificationStrategy> strategies;

    public NotificationFactory(List<INotificationStrategy> strategyList) {
        // Mapeia as estratégias pelo seu nome (EMAIL, SMS, etc)
        this.strategies = strategyList.stream()
                .collect(Collectors.toMap(
                        INotificationStrategy::getMethodName,
                        Function.identity()
                ));
    }

    public INotificationStrategy getStrategy(String method) {
        INotificationStrategy strategy = strategies.get(method.toUpperCase());
        if (strategy == null) {
            // Default para Email se não encontrar
            return strategies.get("EMAIL");
        }
        return strategy;
    }
}
