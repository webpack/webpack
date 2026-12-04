## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,9] name="let"
      init: Literal[12,13] value=1 raw="1"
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
