## tokenizes: tokens

```
name[0,7] =[7,8] name[8,9] ;[9,10] name[10,17] ([17,18] num[18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,7] name="Boolean"
      right: Identifier[8,9] name="g"
  body[1]: ExpressionStatement[10,20]
    expression: CallExpression[10,20]
      callee: Identifier[10,17] name="Boolean"
      arguments: Literal[18,19] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Boolean = g;
Boolean(1);
```

## prints {"mode":"minify"}: code

```
Boolean=g;Boolean(1);
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
Boolean=g,Boolean(1);
```

## prints {"mode":"copy"}: code

```
Boolean=g;Boolean(1)
```
