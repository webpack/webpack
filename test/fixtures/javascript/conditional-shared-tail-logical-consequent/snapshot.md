## tokenizes: tokens

```
name[0,1] ?[1,2] name[2,3] ([3,4] )[4,5] ||[5,7] name[7,15] ([15,16] )[16,17] :[17,18] name[18,26] ([26,27] )[27,28] ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: ConditionalExpression[0,28]
      test: Identifier[0,1] name="c"
      consequent: LogicalExpression[2,17] operator="||"
        left: CallExpression[2,5]
          callee: Identifier[2,3] name="g"
        right: CallExpression[7,17]
          callee: Identifier[7,15] name="longName"
      alternate: CallExpression[18,28]
        callee: Identifier[18,26] name="longName"
```

## prints {"mode":"beautify"}: code

```
c ? g() || longName() : longName();
```

## prints {"mode":"minify"}: code

```
c?g()||longName():longName();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
c&&g()||longName();
```

## prints {"mode":"copy"}: code

```
c?g()||longName():longName();

```
