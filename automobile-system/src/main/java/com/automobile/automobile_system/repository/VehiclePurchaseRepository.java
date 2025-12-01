package com.automobile.automobile_system.repository;

import com.automobile.automobile_system.entity.Vehicle;
import com.automobile.automobile_system.entity.VehiclePurchase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VehiclePurchaseRepository extends JpaRepository<VehiclePurchase, Long> {
    List<VehiclePurchase> findByUserId(Long userId);
    List<VehiclePurchase> findByVehicle(Vehicle vehicle);
    
    @Query("SELECT COUNT(vp) FROM VehiclePurchase vp WHERE vp.vehicle.id = :vehicleId")
    long countByVehicleId(@Param("vehicleId") Long vehicleId);
}

