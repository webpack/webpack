## tokenizes: tokens

```
name[0,3] ([3,4] ([7,8] comment[13,19|15,19|13,15]// )[22,23] =>[24,26] {[27,28] }[28,29] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: CallExpression[0,31]
      callee: Identifier[0,3] name="foo"
      arguments: ArrowFunctionExpression[7,29]
        body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
foo(() => {});
```

## prints {"mode":"minify"}: code

```
foo(()=>{});
```

## prints {"mode":"copy"}: code

```
foo(
  (
    // foo
  ) => {}
);

```
