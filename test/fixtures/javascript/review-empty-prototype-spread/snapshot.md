## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] {[12,13] ...[14,17] {[17,18] name[19,28] :[28,29] null[30,34] }[35,36] ,[36,37] name[38,39] :[39,40] num[41,42] }[43,44] )[44,45] ;[45,46] name[47,54] .[54,55] name[55,58] ([58,59] {[59,60] name[61,62] :[62,63] num[64,65] ,[65,66] ...[67,70] {[70,71] name[72,81] :[81,82] null[83,87] }[88,89] ,[89,90] name[91,92] :[92,93] num[94,95] }[96,97] )[97,98] ;[98,99] name[100,107] .[107,108] name[108,111] ([111,112] {[112,113] ...[114,117] {[117,118] ...[119,122] {[122,123] name[124,133] :[133,134] null[135,139] }[140,141] ,[141,142] name[143,144] :[144,145] num[146,147] }[148,149] ,[149,150] name[151,152] :[152,153] num[154,155] }[156,157] )[157,158] ;[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body[0]: ExpressionStatement[0,46]
    expression: CallExpression[0,45]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: ObjectExpression[12,44]
        properties[0]: SpreadElement[14,36]
          argument: ObjectExpression[17,36]
            properties: Property[19,34] kind="init"
              key: Identifier[19,28] name="__proto__"
              value: Literal[30,34] raw="null"
        properties[1]: Property[38,42] kind="init"
          key: Identifier[38,39] name="a"
          value: Literal[41,42] value=1 raw="1"
  body[1]: ExpressionStatement[47,99]
    expression: CallExpression[47,98]
      callee: MemberExpression[47,58]
        object: Identifier[47,54] name="console"
        property: Identifier[55,58] name="log"
      arguments: ObjectExpression[59,97]
        properties[0]: Property[61,65] kind="init"
          key: Identifier[61,62] name="a"
          value: Literal[64,65] value=1 raw="1"
        properties[1]: SpreadElement[67,89]
          argument: ObjectExpression[70,89]
            properties: Property[72,87] kind="init"
              key: Identifier[72,81] name="__proto__"
              value: Literal[83,87] raw="null"
        properties[2]: Property[91,95] kind="init"
          key: Identifier[91,92] name="b"
          value: Literal[94,95] value=2 raw="2"
  body[2]: ExpressionStatement[100,159]
    expression: CallExpression[100,158]
      callee: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
      arguments: ObjectExpression[112,157]
        properties[0]: SpreadElement[114,149]
          argument: ObjectExpression[117,149]
            properties[0]: SpreadElement[119,141]
              argument: ObjectExpression[122,141]
                properties: Property[124,139] kind="init"
                  key: Identifier[124,133] name="__proto__"
                  value: Literal[135,139] raw="null"
            properties[1]: Property[143,147] kind="init"
              key: Identifier[143,144] name="a"
              value: Literal[146,147] value=1 raw="1"
        properties[1]: Property[151,155] kind="init"
          key: Identifier[151,152] name="b"
          value: Literal[154,155] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
console.log({ ...{ __proto__: null }, a: 1 });
console.log({ a: 1, ...{ __proto__: null }, b: 2 });
console.log({ ...{ ...{ __proto__: null }, a: 1 }, b: 2 });
```

## prints {"mode":"minify"}: code

```
console.log({...{__proto__:null},a:1});console.log({a:1,...{__proto__:null},b:2});console.log({...{...{__proto__:null},a:1},b:2});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log({a:1}),console.log({a:1,b:2}),console.log({a:1,b:2});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log({a:1}),console.log({a:1,b:2}),console.log({a:1,b:2});
```

## prints {"mode":"copy"}: code

```
console.log({ ...{ __proto__: null }, a: 1 });
console.log({ a: 1, ...{ __proto__: null }, b: 2 });
console.log({ ...{ ...{ __proto__: null }, a: 1 }, b: 2 });

```
