## tokenizes: tokens

```
name[0,3] name[4,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: VariableDeclaration[0,7] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="let"
```

## parses: errors

```
warning[4,7]:unexpected-reserved-word warning[4,7]:strict-eval-arguments-binding warning[4,7]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:4)
```
