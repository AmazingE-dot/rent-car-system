package com.eduardo.operaciones_service.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VehiculoDTO {

    private Long id;
    private String marca;
    private String modelo;
    private String placa;
    private Double precioDia;
    private Boolean disponible;
}
