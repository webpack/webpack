## tokenizes: tokens

```
const[0,5] [[6,7] name[7,10] =[11,12] num[13,15] ][15,16] =[17,18] [[19,20] ][20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: ArrayPattern[6,16]
        elements: AssignmentPattern[7,15]
          left: Identifier[7,10] name="let"
          right: Literal[13,15] value=10 raw="10"
      init: ArrayExpression[19,21]
```

## parses: errors

```
warning[7,10]:unexpected-reserved-word warning[7,10]:strict-eval-arguments-binding warning[7,10]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:7)
```
