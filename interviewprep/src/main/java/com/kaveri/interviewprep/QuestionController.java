package com.kaveri.interviewprep;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {
    private final QuestionRepository repository;
    private final AnswerRepository answers;

    public QuestionController(QuestionRepository repository, AnswerRepository answers) {
        this.repository = repository;
        this.answers = answers;
    }

    @GetMapping
    public List<Question> getByTopic(@RequestParam Integer topicId) {
        return repository.findByTopicId(topicId);
    }

    @PostMapping
    public Question add(@RequestBody Question question) {
        return repository.save(question);
    }

    @PutMapping("/{id}")
    public Question update(@PathVariable Integer id, @RequestBody Question data) {
        Question q = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        q.setDifficulty(data.getDifficulty());
        q.setQuestionText(data.getQuestionText());
        q.setModelAnswer(data.getModelAnswer());
        return repository.save(q);
    }

    @DeleteMapping("/{id}")
    @Transactional
    public void delete(@PathVariable Integer id) {
        answers.deleteByQuestionId(id);
        repository.deleteById(id);
    }
}