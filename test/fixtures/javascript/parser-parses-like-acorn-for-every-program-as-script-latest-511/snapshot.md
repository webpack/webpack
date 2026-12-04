## tokenizes: tokens

```
name[0,3] [[4,5] name[5,8] ][8,9] =[10,11] name[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: ArrayPattern[4,9]
        elements: Identifier[5,8] name="let"
      init: Identifier[12,13] name="a"
```

## parses: errors

```
warning[5,8]:unexpected-reserved-word warning[5,8]:strict-eval-arguments-binding warning[5,8]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:5)
```
