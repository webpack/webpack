## tokenizes: tokens

```
name[0,10] [[10,11] string[11,19|12,18]="Object" ][19,20] .[20,21] name[21,35] ([35,36] name[36,40] ,[40,41] string[42,47|43,46]="abs" ,[47,48] {[49,50] name[51,54] :[54,55] function[56,64] ([65,66] )[66,67] {[68,69] name[70,77] .[77,78] name[78,81] ([81,82] string[82,87|83,86]="get" )[87,88] ;[88,89] return[90,96] function[97,105] ([106,107] )[107,108] {[109,110] return[111,117] num[118,120] ;[120,121] }[122,123] ;[123,124] }[125,126] }[127,128] )[128,129] ;[129,130] name[131,138] .[138,139] name[139,142] ([142,143] name[143,147] .[147,148] name[148,151] ([151,152] +/-[152,153] num[153,154] )[154,155] )[155,156] ;[156,157] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
  body[0]: ExpressionStatement[0,130]
    expression: CallExpression[0,129]
      callee: MemberExpression[0,35]
        object: MemberExpression[0,20] computed
          object: Identifier[0,10] name="globalThis"
          property: Literal[11,19] value="Object" raw="'Object'"
        property: Identifier[21,35] name="defineProperty"
      arguments[0]: Identifier[36,40] name="Math"
      arguments[1]: Literal[42,47] value="abs" raw="'abs'"
      arguments[2]: ObjectExpression[49,128]
        properties: Property[51,126] kind="init"
          key: Identifier[51,54] name="get"
          value: FunctionExpression[56,126]
            body: BlockStatement[68,126]
              body[0]: ExpressionStatement[70,89]
                expression: CallExpression[70,88]
                  callee: MemberExpression[70,81]
                    object: Identifier[70,77] name="console"
                    property: Identifier[78,81] name="log"
                  arguments: Literal[82,87] value="get" raw="'get'"
              body[1]: ReturnStatement[90,124]
                argument: FunctionExpression[97,123]
                  body: BlockStatement[109,123]
                    body: ReturnStatement[111,121]
                      argument: Literal[118,120] value=99 raw="99"
  body[1]: ExpressionStatement[131,157]
    expression: CallExpression[131,156]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments: CallExpression[143,155]
        callee: MemberExpression[143,151]
          object: Identifier[143,147] name="Math"
          property: Identifier[148,151] name="abs"
        arguments: UnaryExpression[152,154] prefix operator="-"
          argument: Literal[153,154] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis["Object"].defineProperty(
  Math,
  "abs",
  {
    get: function () {
      console.log("get");
      return function () {
        return 99;
      };
    },
  }
);
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
globalThis["Object"].defineProperty(Math,"abs",{get:function(){console.log("get");return function(){return 99}}});console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
globalThis['Object'].defineProperty(Math, 'abs', { get: function () { console.log('get'); return function () { return 99; }; } }); console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Object.defineProperty(Math,"abs",{get:function(){return console.log("get"),function(){return 99}}}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Object.defineProperty(Math,"abs",{get:function(){return console.log("get"),function(){return 99}}}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Object.defineProperty(Math,`abs`,{get:function(){return console.log(`get`),function(){return 99}}}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Object.defineProperty(Math,`abs`,{get:function(){return console.log(`get`),function(){return 99}}}),console.log(Math.abs(-1));
```
