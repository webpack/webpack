## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* ([16,17] ([17,18] )[18,19] =>[20,22] {[23,24] name[25,28] ([28,29] )[29,30] }[31,32] )[32,33] ([33,34] )[34,35] ;[35,36] name[37,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ExpressionStatement[16,36]
    expression: CallExpression[16,35]
      callee: ArrowFunctionExpression[17,32]
        body: BlockStatement[23,32]
          body: ExpressionStatement[25,30]
            expression: CallExpression[25,30]
              callee: Identifier[25,28] name="foo"
  body[1]: ExpressionStatement[37,42]
    expression: Identifier[37,41] name="kept"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    foo();
  }
)();
kept;
```

## prints {"mode":"minify"}: code

```
(()=>{foo()})();kept;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
kept;
```

## prints {"mode":"copy"}: code

```
/* @__PURE__ */ (() => { foo() })();
kept;

```
