package com.eduardo.vehiculos_service.repository;

import com.eduardo.vehiculos_service.entity.Vehiculo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface VehiculoRepository extends JpaRepository<Vehiculo, Long> {

    List<Vehiculo> findByMarcaIgnoreCase(String marca);

    List<Vehiculo> findByModeloIgnoreCase(String modelo);

    List<Vehiculo> findByDisponible(Boolean disponible);

    Optional<Vehiculo> findByPlaca(String placa);

    boolean existsByPlaca(String placa);
}