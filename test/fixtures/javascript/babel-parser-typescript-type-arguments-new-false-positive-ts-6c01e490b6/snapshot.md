## tokenizes: tokens

```
new[0,3] name[4,5] </>/<=/>=[6,7] name[8,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: BinaryExpression[0,9] operator="<"
      left: NewExpression[0,5]
        callee: Identifier[4,5] name="A"
      right: Identifier[8,9] name="T"
```

## prints {"mode":"beautify"}: code

```
new A() < T;
```

## prints {"mode":"minify"}: code

```
new A<T;
```

## prints {"mode":"copy"}: code

```
new A < T;

```
