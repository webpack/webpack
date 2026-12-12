## tokenizes: tokens

```
[[0,1] {[1,2] name[2,11] :[11,12] name[13,14] ,[14,15] name[16,25] :[25,26] name[27,28] }[28,29] ][29,30] =[31,32] name[33,34] ;[34,35] ([36,37] {[37,38] name[38,39] :[39,40] {[41,42] name[42,51] :[51,52] name[53,54] ,[54,55] name[56,65] :[65,66] name[67,68] }[68,69] }[69,70] =[71,72] name[73,74] )[74,75] ;[75,76] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: ExpressionStatement[0,35]
    expression: AssignmentExpression[0,34] operator="="
      left: ArrayPattern[0,30]
        elements: ObjectPattern[1,29]
          properties[0]: Property[2,14] kind="init"
            key: Identifier[2,11] name="__proto__"
            value: Identifier[13,14] name="a"
          properties[1]: Property[16,28] kind="init"
            key: Identifier[16,25] name="__proto__"
            value: Identifier[27,28] name="b"
      right: Identifier[33,34] name="c"
  body[1]: ExpressionStatement[36,76]
    expression: AssignmentExpression[37,74] operator="="
      left: ObjectPattern[37,70]
        properties: Property[38,69] kind="init"
          key: Identifier[38,39] name="x"
          value: ObjectPattern[41,69]
            properties[0]: Property[42,54] kind="init"
              key: Identifier[42,51] name="__proto__"
              value: Identifier[53,54] name="a"
            properties[1]: Property[56,68] kind="init"
              key: Identifier[56,65] name="__proto__"
              value: Identifier[67,68] name="b"
      right: Identifier[73,74] name="c"
```

## prints {"mode":"beautify"}: code

```
[{ __proto__: a, __proto__: b }] = c;
({ x: { __proto__: a, __proto__: b } } = c);
```

## prints {"mode":"minify"}: code

```
[{__proto__:a,__proto__:b}]=c;({x:{__proto__:a,__proto__:b}}=c);
```

## prints {"mode":"copy"}: code

```
[{__proto__: a, __proto__: b}] = c;
({x: {__proto__: a, __proto__: b}} = c);

```
