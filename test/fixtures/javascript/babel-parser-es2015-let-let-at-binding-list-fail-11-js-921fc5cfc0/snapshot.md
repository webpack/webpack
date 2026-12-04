## tokenizes: tokens

```
name[0,3] [[4,5] ...[5,8] name[8,11] ][11,12] =[13,14] [[15,16] ][16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: VariableDeclaration[0,18] kind="let"
    declarations: VariableDeclarator[4,17]
      id: ArrayPattern[4,12]
        elements: RestElement[5,11]
          argument: Identifier[8,11] name="let"
      init: ArrayExpression[15,17]
```

## parses: errors

```
warning[8,11]:unexpected-reserved-word warning[8,11]:strict-eval-arguments-binding warning[8,11]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:8)
```
