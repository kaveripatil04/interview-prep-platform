package com.kaveri.interviewprep;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AnswerRepository extends JpaRepository<Answer, Integer> {
    List<Answer> findByQuestionIdOrderByIdDesc(Integer questionId);
    void deleteByQuestionId(Integer questionId);
}