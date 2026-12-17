## tokenizes: tokens

```
new[0,3] name[4,5] </>/<=/>=[6,7] name[8,9] </>/<=/>=[10,11] name[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: BinaryExpression[0,13] operator=">"
      left: BinaryExpression[0,9] operator="<"
        left: NewExpression[0,5]
          callee: Identifier[4,5] name="A"
        right: Identifier[8,9] name="B"
      right: Identifier[12,13] name="C"
```

## prints {"mode":"beautify"}: code

```
new A() < B > C;
```

## prints {"mode":"minify"}: code

```
new A<B>C;
```

## prints {"mode":"copy"}: code

```
new A < B >
C

```
