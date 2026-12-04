## tokenizes: tokens

```
const[0,5] {[6,7] name[8,11] }[12,13] =[14,15] {[16,17] }[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: ObjectPattern[6,13]
        properties: Property[8,11] shorthand kind="init"
          key: Identifier[8,11] name="let"
          value: Identifier[8,11] name="let"
      init: ObjectExpression[16,18]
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
