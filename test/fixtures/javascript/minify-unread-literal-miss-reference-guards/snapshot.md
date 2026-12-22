## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] {[13,14] name[14,15] :[15,16] name[16,17] ([17,18] )[18,19] ,[19,20] name[20,21] :[21,22] name[22,23] ([23,24] )[24,25] }[25,26] .[26,27] name[27,28] )[28,29] )[29,30] ;[30,31] name[32,38] .[38,39] name[39,53] ([53,54] name[54,60] .[60,61] name[61,70] ,[70,71] string[71,74|72,73]="b" ,[74,75] {[75,76] name[76,88] :[88,89] true[89,93] ,[93,94] name[94,97] :[97,98] function[98,106] ([106,107] )[107,108] {[108,109] name[109,116] .[116,117] name[117,120] ([120,121] string[121,129|122,128]="getter" )[129,130] ;[130,131] return[131,137] num[138,139] }[139,140] }[140,141] )[141,142] ;[142,143] name[143,144] ,[144,145] void[145,149] ([149,150] {[150,151] name[151,152] :[152,153] name[153,154] ([154,155] )[155,156] }[156,157] .[157,158] name[158,159] )[159,160] ;[160,161] delete[161,167] name[168,174] .[174,175] name[175,184] .[184,185] name[185,186] ;[186,187] try[188,191] {[191,192] ([192,193] {[193,194] name[194,195] :[195,196] name[196,197] ([197,198] )[198,199] }[199,200] .[200,201] name[201,202] )[202,203] ([203,204] )[204,205] }[205,206] catch[206,211] ([211,212] name[212,213] )[213,214] {[214,215] name[215,222] .[222,223] name[223,226] ([226,227] name[227,228] .[228,229] name[229,233] )[233,234] }[234,235] try[236,239] {[239,240] ([240,241] {[241,242] name[242,243] :[243,244] name[244,245] ([245,246] )[246,247] }[247,248] .[248,249] name[249,250] )[250,251] `[251,252] template[252,255] `[255,256] }[256,257] catch[257,262] ([262,263] name[263,264] )[264,265] {[265,266] name[266,273] .[273,274] name[274,277] ([277,278] name[278,279] .[279,280] name[280,284] )[284,285] }[285,286] name[287,294] .[294,295] name[295,298] ([298,299] delete[299,305] ([305,306] {[306,307] name[307,308] :[308,309] name[309,310] ([310,311] )[311,312] }[312,313] .[313,314] name[314,315] )[315,316] )[316,317] ;[317,318] end=319
```

## parses: tree

```
Program[0,319] sourceType="module"
  body[0]: ExpressionStatement[0,31]
    expression: CallExpression[0,30]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: MemberExpression[13,28]
        object: ObjectExpression[13,26]
          properties[0]: Property[14,19] kind="init"
            key: Identifier[14,15] name="a"
            value: CallExpression[16,19]
              callee: Identifier[16,17] name="g"
          properties[1]: Property[20,25] kind="init"
            key: Identifier[20,21] name="c"
            value: CallExpression[22,25]
              callee: Identifier[22,23] name="h"
        property: Identifier[27,28] name="b"
  body[1]: ExpressionStatement[32,143]
    expression: CallExpression[32,142]
      callee: MemberExpression[32,53]
        object: Identifier[32,38] name="Object"
        property: Identifier[39,53] name="defineProperty"
      arguments[0]: MemberExpression[54,70]
        object: Identifier[54,60] name="Object"
        property: Identifier[61,70] name="prototype"
      arguments[1]: Literal[71,74] value="b" raw="\"b\""
      arguments[2]: ObjectExpression[75,141]
        properties[0]: Property[76,93] kind="init"
          key: Identifier[76,88] name="configurable"
          value: Literal[89,93] value=true raw="true"
        properties[1]: Property[94,140] kind="init"
          key: Identifier[94,97] name="get"
          value: FunctionExpression[98,140]
            body: BlockStatement[108,140]
              body[0]: ExpressionStatement[109,131]
                expression: CallExpression[109,130]
                  callee: MemberExpression[109,120]
                    object: Identifier[109,116] name="console"
                    property: Identifier[117,120] name="log"
                  arguments: Literal[121,129] value="getter" raw="\"getter\""
              body[1]: ReturnStatement[131,139]
                argument: Literal[138,139] value=2 raw="2"
  body[2]: ExpressionStatement[143,161]
    expression: SequenceExpression[143,160]
      expressions[0]: Identifier[143,144] name="x"
      expressions[1]: UnaryExpression[145,160] prefix operator="void"
        argument: MemberExpression[150,159]
          object: ObjectExpression[150,157]
            properties: Property[151,156] kind="init"
              key: Identifier[151,152] name="a"
              value: CallExpression[153,156]
                callee: Identifier[153,154] name="g"
          property: Identifier[158,159] name="b"
  body[3]: ExpressionStatement[161,187]
    expression: UnaryExpression[161,186] prefix operator="delete"
      argument: MemberExpression[168,186]
        object: MemberExpression[168,184]
          object: Identifier[168,174] name="Object"
          property: Identifier[175,184] name="prototype"
        property: Identifier[185,186] name="b"
  body[4]: TryStatement[188,235]
    block: BlockStatement[191,206]
      body: ExpressionStatement[192,205]
        expression: CallExpression[192,205]
          callee: MemberExpression[193,202]
            object: ObjectExpression[193,200]
              properties: Property[194,199] kind="init"
                key: Identifier[194,195] name="a"
                value: CallExpression[196,199]
                  callee: Identifier[196,197] name="g"
            property: Identifier[201,202] name="b"
    handler: CatchClause[206,235]
      param: Identifier[212,213] name="e"
      body: BlockStatement[214,235]
        body: ExpressionStatement[215,234]
          expression: CallExpression[215,234]
            callee: MemberExpression[215,226]
              object: Identifier[215,222] name="console"
              property: Identifier[223,226] name="log"
            arguments: MemberExpression[227,233]
              object: Identifier[227,228] name="e"
              property: Identifier[229,233] name="name"
  body[5]: TryStatement[236,286]
    block: BlockStatement[239,257]
      body: ExpressionStatement[240,256]
        expression: TaggedTemplateExpression[240,256]
          tag: MemberExpression[241,250]
            object: ObjectExpression[241,248]
              properties: Property[242,247] kind="init"
                key: Identifier[242,243] name="a"
                value: CallExpression[244,247]
                  callee: Identifier[244,245] name="g"
            property: Identifier[249,250] name="b"
          quasi: TemplateLiteral[251,256]
            quasis: TemplateElement[252,255] value={"raw":"tag","cooked":"tag"} tail
    handler: CatchClause[257,286]
      param: Identifier[263,264] name="e"
      body: BlockStatement[265,286]
        body: ExpressionStatement[266,285]
          expression: CallExpression[266,285]
            callee: MemberExpression[266,277]
              object: Identifier[266,273] name="console"
              property: Identifier[274,277] name="log"
            arguments: MemberExpression[278,284]
              object: Identifier[278,279] name="e"
              property: Identifier[280,284] name="name"
  body[6]: ExpressionStatement[287,318]
    expression: CallExpression[287,317]
      callee: MemberExpression[287,298]
        object: Identifier[287,294] name="console"
        property: Identifier[295,298] name="log"
      arguments: UnaryExpression[299,316] prefix operator="delete"
        argument: MemberExpression[306,315]
          object: ObjectExpression[306,313]
            properties: Property[307,312] kind="init"
              key: Identifier[307,308] name="a"
              value: CallExpression[309,312]
                callee: Identifier[309,310] name="g"
          property: Identifier[314,315] name="b"
```

## prints {"mode":"beautify"}: code

```
console.log({ a: g(), c: h() }.b);
Object.defineProperty(
  Object.prototype,
  "b",
  {
    configurable: true,
    get: function () {
      console.log("getter");
      return 2;
    },
  }
);
x, void { a: g() }.b;
delete Object.prototype.b;
try {
  ({ a: g() }).b();
} catch (e) {
  console.log(e.name);
}
try {
  ({ a: g() }).b`tag`;
} catch (e) {
  console.log(e.name);
}
console.log(delete { a: g() }.b);
```

## prints {"mode":"minify"}: code

```
console.log({a:g(),c:h()}.b);Object.defineProperty(Object.prototype,"b",{configurable:true,get:function(){console.log("getter");return 2}});x,void{a:g()}.b;delete Object.prototype.b;try{({a:g()}).b()}catch(e){console.log(e.name)}try{({a:g()}).b`tag`}catch(e){console.log(e.name)}console.log(delete{a:g()}.b);
```

## prints {"mode":"copy"}: code

```
console.log(({a:g(),c:h()}.b));
Object.defineProperty(Object.prototype,"b",{configurable:true,get:function(){console.log("getter");return 2}});x,void({a:g()}.b);delete Object.prototype.b;
try{({a:g()}.b)()}catch(e){console.log(e.name)}
try{({a:g()}.b)`tag`}catch(e){console.log(e.name)}
console.log(delete({a:g()}.b));

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log({a:g(),c:h()}.b),Object.defineProperty(Object.prototype,"b",{configurable:!0,get:function(){return console.log("getter"),2}}),x,{a:g()}.b,delete Object.prototype.b;try{({a:g()}).b()}catch(e){console.log(e.name)}try{({a:g()}).b`tag`}catch(e){console.log(e.name)}console.log(delete{a:g()}.b);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log({a:g(),c:h()}.b),Object.defineProperty(Object.prototype,"b",{configurable:!0,get:function(){return console.log("getter"),2}}),x,void{a:g()}.b,delete Object.prototype.b;try{({a:g()}).b()}catch(e){console.log(e.name)}try{({a:g()}).b`tag`}catch(e){console.log(e.name)}console.log(delete{a:g()}.b);
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log({a:g(),c:h()}.b),Object.defineProperty(Object.prototype,"b",{configurable:!0,get:function(){return console.log("getter"),2}}),x,{a:g()}.b,delete Object.prototype.b;try{({a:g()}).b()}catch(e){console.log(e.name)}try{({a:g()}).b`tag`}catch(e){console.log(e.name)}console.log(delete{a:g()}.b);
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log({a:g(),c:h()}.b),Object.defineProperty(Object.prototype,"b",{configurable:!0,get:function(){return console.log("getter"),2}}),x,{a:g()}.b,delete Object.prototype.b;try{({a:g()}).b()}catch(e){console.log(e.name)}try{({a:g()}).b`tag`}catch(e){console.log(e.name)}console.log(delete{a:g()}.b);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module"}: code

```
console.log({a:g(),c:h()}.b),Object.defineProperty(Object.prototype,"b",{configurable:!0,get:function(){return console.log("getter"),2}}),x,{a:g()}.b,delete Object.prototype.b;try{({a:g()}).b()}catch(e){console.log(e.name)}try{({a:g()}).b`tag`}catch(e){console.log(e.name)}console.log(delete{a:g()}.b);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":true,"sourceType":"module"}: code

```
console.log({a:g(),c:h()}.b),Object.defineProperty(Object.prototype,"b",{configurable:!0,get:function(){return console.log("getter"),2}}),x,void{a:g()}.b,delete Object.prototype.b;try{({a:g()}).b()}catch(e){console.log(e.name)}try{({a:g()}).b`tag`}catch(e){console.log(e.name)}console.log(delete{a:g()}.b);
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":false,"module":true,"sourceType":"module"}: code

```
console.log({a:g(),c:h()}.b),Object.defineProperty(Object.prototype,"b",{configurable:!0,get:function(){return console.log("getter"),2}}),x,{a:g()}.b,delete Object.prototype.b;try{({a:g()}).b()}catch(e){console.log(e.name)}try{({a:g()}).b`tag`}catch(e){console.log(e.name)}console.log(delete{a:g()}.b);
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false,"module":true,"sourceType":"module"}: code

```
console.log({a:g(),c:h()}.b),Object.defineProperty(Object.prototype,"b",{configurable:!0,get:function(){return console.log("getter"),2}}),x,{a:g()}.b,delete Object.prototype.b;try{({a:g()}).b()}catch(e){console.log(e.name)}try{({a:g()}).b`tag`}catch(e){console.log(e.name)}console.log(delete{a:g()}.b);
```
