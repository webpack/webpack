## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ==/!=/===/!==[3,5] null[5,9] ?[9,10] void[10,14] num[15,16] :[16,17] name[17,18] ==/!=/===/!==[18,20] null[20,24] ?[24,25] void[25,29] num[30,31] :[31,32] name[32,33] ==/!=/===/!==[33,35] null[35,39] ?[39,40] void[40,44] num[45,46] :[46,47] name[47,48] .[48,49] name[49,50] )[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: CallExpression[0,51]
      callee: Identifier[0,1] name="f"
      arguments: ConditionalExpression[2,50]
        test: BinaryExpression[2,9] operator="=="
          left: Identifier[2,3] name="a"
          right: Literal[5,9] raw="null"
        consequent: UnaryExpression[10,16] prefix operator="void"
          argument: Literal[15,16] value=0 raw="0"
        alternate: ConditionalExpression[17,50]
          test: BinaryExpression[17,24] operator="=="
            left: Identifier[17,18] name="b"
            right: Literal[20,24] raw="null"
          consequent: UnaryExpression[25,31] prefix operator="void"
            argument: Literal[30,31] value=0 raw="0"
          alternate: ConditionalExpression[32,50]
            test: BinaryExpression[32,39] operator="=="
              left: Identifier[32,33] name="c"
              right: Literal[35,39] raw="null"
            consequent: UnaryExpression[40,46] prefix operator="void"
              argument: Literal[45,46] value=0 raw="0"
            alternate: MemberExpression[47,50]
              object: Identifier[47,48] name="c"
              property: Identifier[49,50] name="d"
```

## prints {"mode":"beautify"}: code

```
f(a == null ? void 0 : b == null ? void 0 : c == null ? void 0 : c.d);
```

## prints {"mode":"minify"}: code

```
f(a==null?void 0:b==null?void 0:c==null?void 0:c.d);
```

## prints {"mode":"copy"}: code

```
f(a==null?void 0:b==null?void 0:c==null?void 0:c.d)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f(a==null?void 0:b==null||c==null?void 0:c.d);
```
