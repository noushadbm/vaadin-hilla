package com.example.vaadin_hilla;

import com.vaadin.hilla.BrowserCallable;
import com.vaadin.flow.server.auth.AnonymousAllowed;

@BrowserCallable
@AnonymousAllowed
public class HelloService {
    public String sayHello(String name) {
        return "Hello, " + name + " from Java 25!";
    }
}