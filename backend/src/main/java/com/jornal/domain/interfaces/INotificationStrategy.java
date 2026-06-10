package com.jornal.domain.interfaces;

public interface INotificationStrategy {
    void sendNotification(String target, String message);
    String getMethodName();
}
