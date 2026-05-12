package com.eduardo.operaciones_service.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "operaciones")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Operacion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long vehiculoId;
    private String cliente;
    private LocalDate fechaInicio;
    private LocalDate fechaFin;
    private EstadoOperacion estado;
}
