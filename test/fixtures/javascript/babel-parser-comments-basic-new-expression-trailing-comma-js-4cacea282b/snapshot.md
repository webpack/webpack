## tokenizes: tokens

```
new[0,3] name[4,5] ([5,6] name[6,7] ,[7,8] name[9,10] ,[10,11] comment[12,27|14,25|12,14]/* )[27,28] comment[29,43|31,41|29,31]/* ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: NewExpression[0,28]
      callee: Identifier[4,5] name="C"
      arguments[0]: Identifier[6,7] name="a"
      arguments[1]: Identifier[9,10] name="b"
```

## prints {"mode":"beautify"}: code

```
new C(a, b);
```

## prints {"mode":"minify"}: code

```
new C(a,b);
```

## prints {"mode":"copy"}: code

```
new C(a, b, /* comment 1 */) /* comment 2*/;

```
