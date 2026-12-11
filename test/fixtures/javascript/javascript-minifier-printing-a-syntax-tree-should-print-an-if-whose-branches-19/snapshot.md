## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] comment[18,26|20,24|18,20]/* )[26,27] name[27,28] ([28,29] )[29,30] ;[30,31] else[31,35] name[36,37] ([37,38] )[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="t"
    body: BlockStatement[13,40]
      body: IfStatement[14,39]
        test: Identifier[17,18] name="t"
        consequent: ExpressionStatement[27,31]
          expression: CallExpression[27,30]
            callee: Identifier[27,28] name="g"
        alternate: ExpressionStatement[36,39]
          expression: CallExpression[36,39]
            callee: Identifier[36,37] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(t) {
  if (t) g(); else g();
}
```

## prints {"mode":"minify"}: code

```
function f(t){if(t)g();else g()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(t){t/*! c */?g():g()}
```

## prints {"mode":"copy"}: code

```
function f(t){if(t/*! c */)g();else g()}
```
