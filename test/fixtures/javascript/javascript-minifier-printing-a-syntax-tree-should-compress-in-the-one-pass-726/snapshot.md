## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,13] ?.[13,15] name[15,16] .[16,17] name[17,18] ,[18,19] name[20,21] .[21,22] name[22,23] ?.[23,25] name[25,26] ,[26,27] name[28,29] ?.[29,31] name[31,32] ?.[32,34] name[34,35] ,[35,36] name[37,38] ?.[38,40] name[40,41] ,[41,42] name[43,44] ?.[44,46] name[46,47] .[47,48] name[48,55] ([55,56] )[56,57] ,[57,58] name[59,60] .[60,61] name[61,62] .[62,63] name[63,64] )[64,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExpressionStatement[0,66]
    expression: CallExpression[0,65]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: ChainExpression[12,18]
        expression: MemberExpression[12,18]
          object: MemberExpression[12,16] optional
            object: Identifier[12,13] name="a"
            property: Identifier[15,16] name="b"
          property: Identifier[17,18] name="c"
      arguments[1]: ChainExpression[20,26]
        expression: MemberExpression[20,26] optional
          object: MemberExpression[20,23]
            object: Identifier[20,21] name="a"
            property: Identifier[22,23] name="b"
          property: Identifier[25,26] name="c"
      arguments[2]: ChainExpression[28,35]
        expression: MemberExpression[28,35] optional
          object: MemberExpression[28,32] optional
            object: Identifier[28,29] name="a"
            property: Identifier[31,32] name="b"
          property: Identifier[34,35] name="c"
      arguments[3]: ChainExpression[37,41]
        expression: MemberExpression[37,41] optional
          object: Identifier[37,38] name="a"
          property: Identifier[40,41] name="b"
      arguments[4]: ChainExpression[43,57]
        expression: CallExpression[43,57]
          callee: MemberExpression[43,55]
            object: MemberExpression[43,47] optional
              object: Identifier[43,44] name="x"
              property: Identifier[46,47] name="y"
            property: Identifier[48,55] name="toFixed"
      arguments[5]: MemberExpression[59,64]
        object: MemberExpression[59,62]
          object: Identifier[59,60] name="a"
          property: Identifier[61,62] name="b"
        property: Identifier[63,64] name="c"
```

## prints {"mode":"beautify"}: code

```
console.log(a?.b.c, a.b?.c, a?.b?.c, a?.b, x?.y.toFixed(), a.b.c);
```

## prints {"mode":"minify"}: code

```
console.log(a?.b.c,a.b?.c,a?.b?.c,a?.b,x?.y.toFixed(),a.b.c);
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
console.log(a?.b.c,a.b?.c,a?.b?.c,a?.b,x?.y.toFixed(),a.b.c);
```

## prints {"mode":"copy"}: code

```
console.log(a?.b.c, a.b?.c, a?.b?.c, a?.b, x?.y.toFixed(), a.b.c);

```
