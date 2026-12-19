## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* ([13,14] num[14,18] )[18,19] .[19,20] name[20,27] ([27,28] num[28,29] )[29,30] ;[30,31] name[31,38] .[38,39] name[39,42] ([42,43] string[43,55|44,54]="after-pure" )[55,56] ;[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: ExpressionStatement[13,31]
    expression: CallExpression[13,30]
      callee: MemberExpression[13,27]
        object: Literal[14,18] value=1.23 raw="1.23"
        property: Identifier[20,27] name="toFixed"
      arguments: Literal[28,29] value=0 raw="0"
  body[1]: ExpressionStatement[31,57]
    expression: CallExpression[31,56]
      callee: MemberExpression[31,42]
        object: Identifier[31,38] name="console"
        property: Identifier[39,42] name="log"
      arguments: Literal[43,55] value="after-pure" raw="\"after-pure\""
```

## prints {"mode":"beautify"}: code

```
1.23.toFixed(0);
console.log("after-pure");
```

## prints {"mode":"minify"}: code

```
1.23.toFixed(0);console.log("after-pure");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("after-pure");
```

## prints {"mode":"copy"}: code

```
/*@__PURE__*/(1.23).toFixed(0);console.log("after-pure");

```
