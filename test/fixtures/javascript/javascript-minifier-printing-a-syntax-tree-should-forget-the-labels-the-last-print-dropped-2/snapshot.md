## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] name[5,10] :[10,11] comment[12,23|14,21|12,14]/* name[24,29] :[29,30] name[31,32] ([32,33] )[33,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
  body[1]: LabeledStatement[5,35]
    label: Identifier[5,10] name="outer"
    body: LabeledStatement[24,35]
      label: Identifier[24,29] name="inner"
      body: ExpressionStatement[31,35]
        expression: CallExpression[31,34]
          callee: Identifier[31,32] name="b"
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
a();/*! keep */inner:b();
```

## prints {"mode":"copy"}: code

```
a();
outer: /*! keep */ inner: b();

```
