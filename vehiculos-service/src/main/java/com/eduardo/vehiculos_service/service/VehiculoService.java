package com.eduardo.vehiculos_service.service;

import com.eduardo.vehiculos_service.entity.Vehiculo;
import com.eduardo.vehiculos_service.exception.VehiculoException;
import com.eduardo.vehiculos_service.repository.VehiculoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class VehiculoService {

    private final VehiculoRepository repository;

    public VehiculoService(VehiculoRepository repository) {
        this.repository = repository;
    }

    public List<Vehiculo> listarTodos() {
        return repository.findAll();
    }

    public Optional<Vehiculo> buscarPorId(Long id) {
        return repository.findById(id);
    }

    public Vehiculo guardar(Vehiculo vehiculo) {
        if (repository.existsByPlaca(vehiculo.getPlaca())) {
            throw new VehiculoException("Ya existe un vehículo con la placa: " + vehiculo.getPlaca());
        }
        return repository.save(vehiculo);
    }

    public Vehiculo actualizar(Long id, Vehiculo nuevo) {
        return repository.findById(id)
                .map(v -> {
                    if (!v.getPlaca().equals(nuevo.getPlaca()) && repository.existsByPlaca(nuevo.getPlaca())) {
                        throw new VehiculoException("Ya existe un vehículo con la placa: " + nuevo.getPlaca());
                    }
                    v.setMarca(nuevo.getMarca());
                    v.setModelo(nuevo.getModelo());
                    v.setPlaca(nuevo.getPlaca());
                    v.setPrecioDia(nuevo.getPrecioDia());
                    v.setDisponible(nuevo.getDisponible());
                    return repository.save(v);
                }).orElseThrow(() -> new VehiculoException("Vehículo no encontrado con id: " + id));
    }

    public void eliminar(Long id) {
        repository.deleteById(id);
    }

    public List<Vehiculo> buscarMarca(String marca) {
        return repository.findByMarcaIgnoreCase(marca);
    }

    public List<Vehiculo> buscarModelo(String modelo) {
        return repository.findByModeloIgnoreCase(modelo);
    }

    public List<Vehiculo> buscarDisponible(Boolean estado) {
        return repository.findByDisponible(estado);
    }
}