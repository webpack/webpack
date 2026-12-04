## tokenizes: tokens

```
const[0,5] [[6,7] name[7,10] ][10,11] =[12,13] [[14,15] ][15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: ArrayPattern[6,11]
        elements: Identifier[7,10] name="let"
      init: ArrayExpression[14,16]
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
