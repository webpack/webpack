## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] regexp[9,12|10,11]=/b/ }[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,14]
        properties: Property[6,12] kind="init"
          key: Identifier[6,7] name="a"
          value: Literal[9,12] raw="/b/"
```

## prints {"mode":"beautify"}: code

```
x = { a: /b/ };
```

## prints {"mode":"minify"}: code

```
x={a:/b/};
```
