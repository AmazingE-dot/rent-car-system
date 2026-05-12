package com.eduardo.operaciones_service.client;

import com.eduardo.operaciones_service.dto.VehiculoDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "vehiculos-service")
public interface VehiculoClient {

    @GetMapping("/vehiculos/{id}")
    VehiculoDTO buscarVehiculo(@PathVariable Long id);

    @PutMapping("/vehiculos/{id}")
    VehiculoDTO actualizarVehiculo(@PathVariable Long id, @RequestBody VehiculoDTO vehiculo);
}
