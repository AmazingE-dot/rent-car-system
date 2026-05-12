package com.eduardo.operaciones_service.repository;

import com.eduardo.operaciones_service.entity.Operacion;
import com.eduardo.operaciones_service.entity.EstadoOperacion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OperacionRepository extends JpaRepository<Operacion, Long> {

    List<Operacion> findByCliente(String cliente);

    List<Operacion> findByEstado(EstadoOperacion estado);

    List<Operacion> findByVehiculoId(Long vehiculoId);
}
