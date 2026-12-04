## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] string[12,14|13,13]="" end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="let"
      init: Literal[12,14] raw="''"
```

## parses: errors

```
warning[6,9]:unexpected-reserved-word warning[6,9]:strict-eval-arguments-binding warning[6,9]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:6)
```
