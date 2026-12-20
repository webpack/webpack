## tokenizes: tokens

```
name[0,1] ?[1,2] name[2,3] :[3,4] name[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: ConditionalExpression[0,5]
      test: Identifier[0,1] name="x"
      consequent: Identifier[2,3] name="x"
      alternate: Identifier[4,5] name="y"
```

## prints {"mode":"beautify"}: code

```
x ? x : y;
```

## prints {"mode":"minify"}: code

```
x?x:y;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x||y;
```

## prints {"mode":"copy"}: code

```
x?x:y
```
