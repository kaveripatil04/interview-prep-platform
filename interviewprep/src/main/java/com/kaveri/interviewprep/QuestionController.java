package com.kaveri.interviewprep;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {
    private final QuestionRepository repository;

    public QuestionController(QuestionRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Question> getByTopic(@RequestParam Integer topicId) {
        return repository.findByTopicId(topicId);
    }

    @PostMapping
    public Question add(@RequestBody Question question) {
        return repository.save(question);
    }
}