package com.example.islamic;

import jakarta.persistence.*;

@Entity
@Table(name = "districts")
public class District {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String nameBn;
    @Column(unique = true)
    public String nameEn;
    public double latitude;
    public double longitude;
}