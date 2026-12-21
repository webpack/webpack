## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] name[5,10] :[10,11] name[12,17] :[17,18] name[19,20] ([20,21] )[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
  body[1]: LabeledStatement[5,23]
    label: Identifier[5,10] name="outer"
    body: LabeledStatement[12,23]
      label: Identifier[12,17] name="inner"
      body: ExpressionStatement[19,23]
        expression: CallExpression[19,22]
          callee: Identifier[19,20] name="b"
```

## prints {"mode":"beautify"}: code

```
a();
outer: inner: b();
```

## prints {"mode":"minify"}: code

```
a();outer:inner:b();
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
a(),b();
```

## prints {"mode":"copy"}: code

```
a();
outer: inner: b();

```
