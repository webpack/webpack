## tokenizes: tokens

```
name[0,2] ([2,3] name[3,4] ,[4,5] {[6,7] name[8,9] }[10,11] ,[11,12] comment[13,28|15,26|13,15]/* )[28,29] comment[30,45|32,43|30,32]/* ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExpressionStatement[0,46]
    expression: CallExpression[0,29]
      callee: Identifier[0,2] name="fn"
      arguments[0]: Identifier[3,4] name="a"
      arguments[1]: ObjectExpression[6,11]
        properties: Property[8,9] shorthand kind="init"
          key: Identifier[8,9] name="b"
          value: Identifier[8,9] name="b"
```

## prints {"mode":"beautify"}: code

```
fn(a, { b: b });
```

## prints {"mode":"minify"}: code

```
fn(a,{b:b});
```

## prints {"mode":"copy"}: code

```
fn(a, { b }, /* comment 1 */) /* comment 2 */;

```
