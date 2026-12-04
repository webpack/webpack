## tokenizes: tokens

```
name[0,3] {[4,5] name[6,9] =[10,11] num[12,14] }[15,16] =[17,18] {[19,20] }[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: VariableDeclaration[0,22] kind="let"
    declarations: VariableDeclarator[4,21]
      id: ObjectPattern[4,16]
        properties: Property[6,14] shorthand kind="init"
          key: Identifier[6,9] name="let"
          value: AssignmentPattern[6,14]
            left: Identifier[6,9] name="let"
            right: Literal[12,14] value=10 raw="10"
      init: ObjectExpression[19,21]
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
