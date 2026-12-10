## tokenizes: tokens

```
if[0,2] ([3,4] name[4,8] )[8,9] name[10,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body: IfStatement[0,14]
    test: Identifier[4,8] name="cond"
    consequent: ExpressionStatement[10,14]
      expression: Identifier[10,13] name="let"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:10)
```
