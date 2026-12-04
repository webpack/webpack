## tokenizes: tokens

```
const[0,5] [[6,7] ...[7,10] name[10,13] ][13,14] =[15,16] [[17,18] ][18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: ArrayPattern[6,14]
        elements: RestElement[7,13]
          argument: Identifier[10,13] name="let"
      init: ArrayExpression[17,19]
```

## parses: errors

```
warning[10,13]:unexpected-reserved-word warning[10,13]:strict-eval-arguments-binding warning[10,13]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:10)
```
