package com.automobile.automobile_system.repository;

import com.automobile.automobile_system.entity.TestDriveRequest;
import com.automobile.automobile_system.entity.User;
import com.automobile.automobile_system.entity.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TestDriveRequestRepository extends JpaRepository<TestDriveRequest, Long> {
    List<TestDriveRequest> findByUser(User user);
    List<TestDriveRequest> findByUserOrderByCreatedAtDesc(User user);
    List<TestDriveRequest> findAllByOrderByCreatedAtDesc();
    List<TestDriveRequest> findByVehicle(Vehicle vehicle);
    
    @Query("SELECT COUNT(t) FROM TestDriveRequest t WHERE t.vehicle.id = :vehicleId")
    long countByVehicleId(@Param("vehicleId") Long vehicleId);
}

