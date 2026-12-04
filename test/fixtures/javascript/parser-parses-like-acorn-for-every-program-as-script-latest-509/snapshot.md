## tokenizes: tokens

```
name[0,3] name[4,7] =[8,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,7] name="let"
      init: Literal[10,11] value=1 raw="1"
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
