## tokenizes: tokens

```
name[0,10] ([10,11] ([11,12] )[12,13] =>[14,16] {[17,18] comment[21,25|23,25|21,23]// name[28,29] ([29,30] )[30,31] ;[31,32] }[33,34] )[34,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: CallExpression[0,35]
      callee: Identifier[0,10] name="beforeEach"
      arguments: ArrowFunctionExpression[11,34]
        body: BlockStatement[17,34]
          body: ExpressionStatement[28,32]
            expression: CallExpression[28,31]
              callee: Identifier[28,29] name="a"
```

## prints {"mode":"beautify"}: code

```
beforeEach(
  () => {
    a();
  }
);
```

## prints {"mode":"minify"}: code

```
beforeEach(()=>{a()});
```

## prints {"mode":"copy"}: code

```
beforeEach(() => {
  // c
  a();
});

```
