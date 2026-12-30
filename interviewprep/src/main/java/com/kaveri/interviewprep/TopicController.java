package com.kaveri.interviewprep;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/topics")
public class TopicController {
    private final TopicRepository repository;

    public TopicController(TopicRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Topic> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public Topic add(@RequestBody Topic topic) {
        return repository.save(topic);
    }
}