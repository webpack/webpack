## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] name[9,12] /[13,14] num[15,16] ;[16,17] name[18,21] error[22,24]:unterminated-comment end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[4,7]:unexpected-reserved-word warning[4,7]:strict-eval-arguments-binding warning[9,12]:unexpected-reserved-word error[22,22]:unterminated-comment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:4)
```
