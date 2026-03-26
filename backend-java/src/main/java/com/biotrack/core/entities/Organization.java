package com.biotrack.core.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "organizations")
public class Organization extends BaseEntity {
    public Organization() {}
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getDomain() { return domain; }
    public void setDomain(String domain) { this.domain = domain; }
    
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    
    public String getContactEmail() { return contactEmail; }
    public void setContactEmail(String contactEmail) { this.contactEmail = contactEmail; }

    public Integer getLateGraceInMinutes() { return lateGraceInMinutes; }
    public void setLateGraceInMinutes(Integer lateGraceInMinutes) { this.lateGraceInMinutes = lateGraceInMinutes; }
    
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
    @Column(nullable = false, unique = true)
    private String name;

    @Column(unique = true)
    private String domain; // school.edu or office.com

    private String address;
    private String contactEmail;
    
    // Configuration for late marks (e.g., 15 mins)
    private Integer lateGraceInMinutes = 15;
    
    private boolean active = true;
}
