package com.eduardo.operaciones_service.dto;

import lombok.*;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AlquilerRequest {

    private Long vehiculoId;
    private String cliente;
    private LocalDate fechaInicio;
    private LocalDate fechaFin;
}
