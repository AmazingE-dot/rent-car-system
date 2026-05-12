package com.eduardo.vehiculos_service.controller;

import com.eduardo.vehiculos_service.entity.Vehiculo;
import com.eduardo.vehiculos_service.service.VehiculoService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vehiculos")
public class VehiculoController {

    private final VehiculoService service;

    public VehiculoController(VehiculoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Vehiculo> listar() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public Vehiculo buscar(@PathVariable Long id) {
        return service.buscarPorId(id).orElseThrow();
    }

    @PostMapping
    public Vehiculo guardar(@RequestBody Vehiculo vehiculo) {
        return service.guardar(vehiculo);
    }

    @PutMapping("/{id}")
    public Vehiculo actualizar(@PathVariable Long id,
                               @RequestBody Vehiculo vehiculo) {
        return service.actualizar(id, vehiculo);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }

    @GetMapping("/marca/{marca}")
    public List<Vehiculo> marca(@PathVariable String marca) {
        return service.buscarMarca(marca);
    }

    @GetMapping("/modelo/{modelo}")
    public List<Vehiculo> modelo(@PathVariable String modelo) {
        return service.buscarModelo(modelo);
    }

    @GetMapping("/disponible/{estado}")
    public List<Vehiculo> disponible(@PathVariable Boolean estado) {
        return service.buscarDisponible(estado);
    }
}