package com.eduardo.operaciones_service.service;

import com.eduardo.operaciones_service.client.VehiculoClient;
import com.eduardo.operaciones_service.dto.VehiculoDTO;
import com.eduardo.operaciones_service.entity.EstadoOperacion;
import com.eduardo.operaciones_service.entity.Operacion;
import com.eduardo.operaciones_service.exception.OperacionException;
import com.eduardo.operaciones_service.repository.OperacionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class OperacionService {

    private final OperacionRepository repository;
    private final VehiculoClient vehiculoClient;

    public OperacionService(OperacionRepository repository, VehiculoClient vehiculoClient) {
        this.repository = repository;
        this.vehiculoClient = vehiculoClient;
    }

    @Transactional
    public Operacion alquilar(Long vehiculoId, String cliente, java.time.LocalDate fechaInicio, java.time.LocalDate fechaFin) {
        VehiculoDTO vehiculo = vehiculoClient.buscarVehiculo(vehiculoId);

        if (!vehiculo.getDisponible()) {
            throw new OperacionException("El vehículo no está disponible");
        }

        Operacion operacion = Operacion.builder()
                .vehiculoId(vehiculoId)
                .cliente(cliente)
                .fechaInicio(fechaInicio)
                .fechaFin(fechaFin)
                .estado(EstadoOperacion.ACTIVA)
                .build();

        operacion = repository.save(operacion);

        vehiculo.setDisponible(false);
        vehiculoClient.actualizarVehiculo(vehiculoId, vehiculo);

        return operacion;
    }

    @Transactional
    public Operacion cancelar(Long id) {
        Operacion operacion = repository.findById(id)
                .orElseThrow(() -> new OperacionException("Operación no encontrada con id: " + id));

        if (operacion.getEstado() == EstadoOperacion.CANCELADA) {
            throw new OperacionException("La operación ya está cancelada");
        }

        operacion.setEstado(EstadoOperacion.CANCELADA);
        repository.save(operacion);

        VehiculoDTO vehiculo = vehiculoClient.buscarVehiculo(operacion.getVehiculoId());
        vehiculo.setDisponible(true);
        vehiculoClient.actualizarVehiculo(operacion.getVehiculoId(), vehiculo);

        return operacion;
    }

    public List<Operacion> listarTodos() {
        return repository.findAll();
    }

    public Optional<Operacion> buscarPorId(Long id) {
        return repository.findById(id);
    }

    public List<Operacion> buscarPorCliente(String cliente) {
        return repository.findByCliente(cliente);
    }

    public List<Operacion> buscarPorEstado(EstadoOperacion estado) {
        return repository.findByEstado(estado);
    }
}
