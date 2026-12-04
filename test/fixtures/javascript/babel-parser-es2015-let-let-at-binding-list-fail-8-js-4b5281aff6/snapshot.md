## tokenizes: tokens

```
const[0,5] {[6,7] name[8,11] =[12,13] num[14,16] }[17,18] =[19,20] {[21,22] }[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: ObjectPattern[6,18]
        properties: Property[8,16] shorthand kind="init"
          key: Identifier[8,11] name="let"
          value: AssignmentPattern[8,16]
            left: Identifier[8,11] name="let"
            right: Literal[14,16] value=10 raw="10"
      init: ObjectExpression[21,23]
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
