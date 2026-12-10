## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] name[8,9] :[10,11] name[12,13] ?[14,15] name[16,17] :[18,19] name[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,21]
        test: Identifier[4,5] name="a"
        consequent: Identifier[8,9] name="b"
        alternate: ConditionalExpression[12,21]
          test: Identifier[12,13] name="c"
          consequent: Identifier[16,17] name="d"
          alternate: Identifier[20,21] name="e"
```

## prints {"mode":"beautify"}: code

```
x = a ? b : c ? d : e;
```

## prints {"mode":"minify"}: code

```
x=a?b:c?d:e;
```
