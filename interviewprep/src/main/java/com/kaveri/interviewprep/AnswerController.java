package com.kaveri.interviewprep;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/answers")
public class AnswerController {
    private final AnswerRepository repository;

    public AnswerController(AnswerRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Answer> history(@RequestParam Integer questionId) {
        return repository.findByQuestionIdOrderByIdDesc(questionId);
    }

    @PostMapping
    public Answer add(@RequestBody Answer answer) {
        if (answer.getAnswerText() == null || answer.getAnswerText().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Answer is empty");
        }
        return repository.save(answer);
    }
}