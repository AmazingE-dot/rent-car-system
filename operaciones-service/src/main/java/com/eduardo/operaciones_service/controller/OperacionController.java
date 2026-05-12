package com.eduardo.operaciones_service.controller;

import com.eduardo.operaciones_service.dto.AlquilerRequest;
import com.eduardo.operaciones_service.entity.Operacion;
import com.eduardo.operaciones_service.service.OperacionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/operaciones")
public class OperacionController {

    private final OperacionService service;

    public OperacionController(OperacionService service) {
        this.service = service;
    }

    @PostMapping("/alquilar")
    public Operacion alquilar(@RequestBody AlquilerRequest request) {
        return service.alquilar(
                request.getVehiculoId(),
                request.getCliente(),
                request.getFechaInicio(),
                request.getFechaFin()
        );
    }

    @PostMapping("/cancelar/{id}")
    public Operacion cancelar(@PathVariable Long id) {
        return service.cancelar(id);
    }

    @GetMapping
    public List<Operacion> listarTodos() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public Operacion buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id).orElseThrow();
    }

    @GetMapping("/cliente/{cliente}")
    public List<Operacion> buscarPorCliente(@PathVariable String cliente) {
        return service.buscarPorCliente(cliente);
    }

    @GetMapping("/estado/{estado}")
    public List<Operacion> buscarPorEstado(@PathVariable String estado) {
        return service.buscarPorEstado(com.eduardo.operaciones_service.entity.EstadoOperacion.valueOf(estado.toUpperCase()));
    }
}
