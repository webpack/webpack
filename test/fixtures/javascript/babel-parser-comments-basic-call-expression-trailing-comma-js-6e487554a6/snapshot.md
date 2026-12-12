## tokenizes: tokens

```
name[0,2] ([2,3] name[3,4] ,[4,5] name[6,7] ,[7,8] comment[9,24|11,22|9,11]/* )[24,25] comment[26,40|28,38|26,28]/* ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: CallExpression[0,25]
      callee: Identifier[0,2] name="fn"
      arguments[0]: Identifier[3,4] name="a"
      arguments[1]: Identifier[6,7] name="b"
```

## prints {"mode":"beautify"}: code

```
fn(a, b);
```

## prints {"mode":"minify"}: code

```
fn(a,b);
```

## prints {"mode":"copy"}: code

```
fn(a, b, /* comment 1 */) /* comment 2*/;

```
