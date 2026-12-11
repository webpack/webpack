## tokenizes: tokens

```
([0,1] {[1,2] comment[3,10|5,8|3,5]/* name[11,16] comment[17,24|19,22|17,19]/* *[25,26] comment[27,34|29,32|27,29]/* name[35,36] comment[37,44|39,42|37,39]/* ([45,46] comment[46,53|48,51|46,48]/* name[54,55] comment[56,63|58,61|56,58]/* ,[63,64] comment[65,72|67,70|65,67]/* )[72,73] comment[74,81|76,79|74,76]/* {[82,83] }[83,84] }[85,86] )[86,87] ([88,89] {[89,90] name[91,96] comment[97,104|99,102|97,99]/* *[105,106] name[106,107] ([108,109] )[109,110] {[111,112] }[112,113] }[114,115] )[115,116] ;[116,117] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body: ExpressionStatement[0,117]
    expression: CallExpression[0,116]
      callee: ObjectExpression[1,86]
        properties: Property[11,84] method kind="init"
          key: Identifier[35,36] name="f"
          value: FunctionExpression[45,84] generator async
            params: Identifier[54,55] name="a"
            body: BlockStatement[82,84]
      arguments: ObjectExpression[89,115]
        properties: Property[91,113] method kind="init"
          key: Identifier[106,107] name="f"
          value: FunctionExpression[108,113] generator async
            body: BlockStatement[111,113]
```

## prints {"mode":"beautify"}: code

```
({ async* f(a) {} })({ async* f() {} });
```

## prints {"mode":"minify"}: code

```
({async*f(a){}})({async*f(){}});
```

## prints {"mode":"copy"}: code

```
({ /* 1 */ async /* 2 */ * /* 3 */ f /* 4 */ (/* 5 */ a /* 6 */, /* 7 */) /* 8 */ {} })
({ async /* 1 */ *f () {} });

```
