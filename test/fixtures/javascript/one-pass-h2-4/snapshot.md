## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] {[22,23] }[23,24] ;[24,25] }[26,27] name[28,35] .[35,36] name[36,39] ([39,40] name[40,46] .[46,47] name[47,51] ([51,52] {[52,53] name[54,63] :[63,64] null[65,69] ,[69,70] name[71,72] :[72,73] num[74,75] }[76,77] )[77,78] ,[78,79] name[80,86] .[86,87] name[87,91] ([91,92] {[92,93] string[94,105|95,104]="__proto__" :[105,106] [[107,108] ][108,109] ,[109,110] name[111,112] :[112,113] num[114,115] }[116,117] )[117,118] )[118,119] ;[119,120] name[121,128] .[128,129] name[129,132] ([132,133] name[133,139] .[139,140] name[140,144] ([144,145] {[145,146] name[147,156] :[156,157] name[158,159] ([159,160] )[160,161] ,[161,162] name[163,164] :[164,165] num[166,167] }[168,169] )[169,170] ,[170,171] name[172,178] .[178,179] name[179,183] ([183,184] {[184,185] [[186,187] string[187,198|188,197]="__proto__" ][198,199] :[199,200] num[201,202] }[203,204] )[204,205] )[205,206] ;[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,27]
      body: ReturnStatement[15,25]
        argument: ObjectExpression[22,24]
  body[1]: ExpressionStatement[28,120]
    expression: CallExpression[28,119]
      callee: MemberExpression[28,39]
        object: Identifier[28,35] name="console"
        property: Identifier[36,39] name="log"
      arguments[0]: CallExpression[40,78]
        callee: MemberExpression[40,51]
          object: Identifier[40,46] name="Object"
          property: Identifier[47,51] name="keys"
        arguments: ObjectExpression[52,77]
          properties[0]: Property[54,69] kind="init"
            key: Identifier[54,63] name="__proto__"
            value: Literal[65,69] raw="null"
          properties[1]: Property[71,75] kind="init"
            key: Identifier[71,72] name="a"
            value: Literal[74,75] value=1 raw="1"
      arguments[1]: CallExpression[80,118]
        callee: MemberExpression[80,91]
          object: Identifier[80,86] name="Object"
          property: Identifier[87,91] name="keys"
        arguments: ObjectExpression[92,117]
          properties[0]: Property[94,109] kind="init"
            key: Literal[94,105] value="__proto__" raw="\"__proto__\""
            value: ArrayExpression[107,109]
          properties[1]: Property[111,115] kind="init"
            key: Identifier[111,112] name="b"
            value: Literal[114,115] value=2 raw="2"
  body[2]: ExpressionStatement[121,207]
    expression: CallExpression[121,206]
      callee: MemberExpression[121,132]
        object: Identifier[121,128] name="console"
        property: Identifier[129,132] name="log"
      arguments[0]: CallExpression[133,170]
        callee: MemberExpression[133,144]
          object: Identifier[133,139] name="Object"
          property: Identifier[140,144] name="keys"
        arguments: ObjectExpression[145,169]
          properties[0]: Property[147,161] kind="init"
            key: Identifier[147,156] name="__proto__"
            value: CallExpression[158,161]
              callee: Identifier[158,159] name="f"
          properties[1]: Property[163,167] kind="init"
            key: Identifier[163,164] name="c"
            value: Literal[166,167] value=3 raw="3"
      arguments[1]: CallExpression[172,205]
        callee: MemberExpression[172,183]
          object: Identifier[172,178] name="Object"
          property: Identifier[179,183] name="keys"
        arguments: ObjectExpression[184,204]
          properties: Property[186,202] computed kind="init"
            key: Literal[187,198] value="__proto__" raw="\"__proto__\""
            value: Literal[201,202] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return {};
}
console.log(
  Object.keys({ __proto__: null, a: 1 }),
  Object.keys({ __proto__: [], b: 2 })
);
console.log(
  Object.keys({ __proto__: f(), c: 3 }),
  Object.keys({ ["__proto__"]: 1 })
);
```

## prints {"mode":"minify"}: code

```
function f(){return{}}console.log(Object.keys({__proto__:null,a:1}),Object.keys({__proto__:[],b:2}));console.log(Object.keys({__proto__:f(),c:3}),Object.keys({["__proto__"]:1}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return{}}console.log(["a"],["b"]),console.log(Object.keys({__proto__:f(),c:3}),["__proto__"]);
```

## prints {"mode":"copy"}: code

```
function f() { return {}; }
console.log(Object.keys({ __proto__: null, a: 1 }), Object.keys({ "__proto__": [], b: 2 }));
console.log(Object.keys({ __proto__: f(), c: 3 }), Object.keys({ ["__proto__"]: 1 }));

```
