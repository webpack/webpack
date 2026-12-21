## tokenizes: tokens

```
([0,1] comment[1,16|3,14|1,3]/* ([17,18] ([18,19] )[19,20] =>[21,23] !/~[24,25] num[25,26] )[26,27] ([27,28] )[28,29] ?[30,31] ([32,33] )[33,34] =>[35,37] name[38,39] ([39,40] )[40,41] :[42,43] ([44,45] )[45,46] =>[47,49] {[50,51] }[51,52] )[52,53] ([53,54] )[54,55] ;[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ExpressionStatement[0,56]
    expression: CallExpression[0,55]
      callee: ConditionalExpression[17,52]
        test: CallExpression[17,29]
          callee: ArrowFunctionExpression[18,26] expression
            body: UnaryExpression[24,26] prefix operator="!"
              argument: Literal[25,26] value=0 raw="0"
        consequent: ArrowFunctionExpression[32,41] expression
          body: CallExpression[38,41]
            callee: Identifier[38,39] name="x"
        alternate: ArrowFunctionExpression[44,52]
          body: BlockStatement[50,52]
```

## prints {"mode":"beautify"}: code

```
((() => !0)() ? () => x() : () => {})();
```

## prints {"mode":"minify"}: code

```
((()=>!0)()?()=>x():()=>{})();
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
x();
```

## prints {"mode":"copy"}: code

```
(/* @__PURE__ */ (() => !0)() ? () => x() : () => {})();

```
