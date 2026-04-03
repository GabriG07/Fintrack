package com.fintrack.repository;

import com.fintrack.model.RefreshToken;
import com.fintrack.model.User;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {
    Optional<RefreshToken> findByToken(String token);

    // @Transactional necessário em métodos de escrita que não sejam save/delete por id
    @Transactional
    void deleteByUser(User user);

}
