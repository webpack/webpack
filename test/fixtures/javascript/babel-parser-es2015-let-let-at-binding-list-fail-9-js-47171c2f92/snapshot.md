## tokenizes: tokens

```
name[0,3] [[4,5] name[5,8] =[9,10] num[11,13] ][13,14] =[15,16] [[17,18] ][18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,20] kind="let"
    declarations: VariableDeclarator[4,19]
      id: ArrayPattern[4,14]
        elements: AssignmentPattern[5,13]
          left: Identifier[5,8] name="let"
          right: Literal[11,13] value=10 raw="10"
      init: ArrayExpression[17,19]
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
