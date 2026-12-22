## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] comment[10,30|12,28|10,12]/* name[31,38] :[38,39] num[40,41] ,[41,42] name[43,52] :[52,53] num[54,55] ,[55,56] name[57,64] :[64,65] num[66,67] }[68,69] ;[69,70] name[71,77] .[77,78] name[78,92] ([92,93] name[93,94] ,[94,95] string[96,106|97,105]="zDefined" ,[106,107] {[108,109] name[110,115] :[115,116] num[117,118] ,[118,119] name[120,130] :[130,131] true[132,136] }[137,138] )[138,139] ;[139,140] name[141,148] .[148,149] name[149,152] ([152,153] name[153,154] .[154,155] name[155,162] ,[162,163] name[164,165] .[165,166] name[166,175] ,[175,176] name[177,178] .[178,179] name[179,186] ,[186,187] name[188,189] [[189,190] string[190,199|191,198]="_zUnder" ][199,200] ,[200,201] name[202,203] .[203,204] name[204,212] ,[212,213] string[214,224|215,223]="zDefined" in[225,227] name[228,229] )[229,230] ;[230,231] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: VariableDeclaration[0,70] kind="var"
    declarations: VariableDeclarator[4,69]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,69]
        properties[0]: Property[31,41] kind="init"
          key: Identifier[31,38] name="zMarked"
          value: Literal[40,41] value=1 raw="1"
        properties[1]: Property[43,55] kind="init"
          key: Identifier[43,52] name="zUnmarked"
          value: Literal[54,55] value=2 raw="2"
        properties[2]: Property[57,67] kind="init"
          key: Identifier[57,64] name="_zUnder"
          value: Literal[66,67] value=3 raw="3"
  body[1]: ExpressionStatement[71,140]
    expression: CallExpression[71,139]
      callee: MemberExpression[71,92]
        object: Identifier[71,77] name="Object"
        property: Identifier[78,92] name="defineProperty"
      arguments[0]: Identifier[93,94] name="o"
      arguments[1]: Literal[96,106] value="zDefined" raw="\"zDefined\""
      arguments[2]: ObjectExpression[108,138]
        properties[0]: Property[110,118] kind="init"
          key: Identifier[110,115] name="value"
          value: Literal[117,118] value=4 raw="4"
        properties[1]: Property[120,136] kind="init"
          key: Identifier[120,130] name="enumerable"
          value: Literal[132,136] value=true raw="true"
  body[2]: ExpressionStatement[141,231]
    expression: CallExpression[141,230]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments[0]: MemberExpression[153,162]
        object: Identifier[153,154] name="o"
        property: Identifier[155,162] name="zMarked"
      arguments[1]: MemberExpression[164,175]
        object: Identifier[164,165] name="o"
        property: Identifier[166,175] name="zUnmarked"
      arguments[2]: MemberExpression[177,186]
        object: Identifier[177,178] name="o"
        property: Identifier[179,186] name="_zUnder"
      arguments[3]: MemberExpression[188,200] computed
        object: Identifier[188,189] name="o"
        property: Literal[190,199] value="_zUnder" raw="\"_zUnder\""
      arguments[4]: MemberExpression[202,212]
        object: Identifier[202,203] name="o"
        property: Identifier[204,212] name="zDefined"
      arguments[5]: BinaryExpression[214,229] operator="in"
        left: Literal[214,224] value="zDefined" raw="\"zDefined\""
        right: Identifier[228,229] name="o"
```

## prints {"mode":"beautify"}: code

```
var o = { zMarked: 1, zUnmarked: 2, _zUnder: 3 };
Object.defineProperty(o, "zDefined", { value: 4, enumerable: true });
console.log(
  o.zMarked,
  o.zUnmarked,
  o._zUnder,
  o["_zUnder"],
  o.zDefined,
  "zDefined" in o
);
```

## prints {"mode":"minify"}: code

```
var o={zMarked:1,zUnmarked:2,_zUnder:3};Object.defineProperty(o,"zDefined",{value:4,enumerable:true});console.log(o.zMarked,o.zUnmarked,o._zUnder,o["_zUnder"],o.zDefined,"zDefined"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
var o={o:1,i:2,U:3};Object.defineProperty(o,"m",{value:4,enumerable:!0}),console.log(o.o,o.i,o.U,o.U,o.m,"m"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
var o={o:1,i:2,_zUnder:3};Object.defineProperty(o,"U",{value:4,enumerable:!0}),console.log(o.o,o.i,o._zUnder,o._zUnder,o.U,"U"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
var o={o:1,i:2,U:3};Object.defineProperty(o,"m",{value:4,enumerable:!0}),console.log(o.o,o.i,o.U,o.U,o.m,"m"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
var o={o:1,zUnmarked:2,_zUnder:3};Object.defineProperty(o,"zDefined",{value:4,enumerable:!0}),console.log(o.o,o.zUnmarked,o._zUnder,o._zUnder,o.zDefined,"zDefined"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
var o={_$zMarked$_:1,_$zUnmarked$_:2,_$_zUnder$_:3};Object.defineProperty(o,"_$zDefined$_",{value:4,enumerable:!0}),console.log(o._$zMarked$_,o._$zUnmarked$_,o._$_zUnder$_,o._$_zUnder$_,o._$zDefined$_,"_$zDefined$_"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
var o={_$zMarked$S_:1,_$zUnmarked$S_:2,_$_zUnder$S_:3};Object.defineProperty(o,"_$zDefined$S_",{value:4,enumerable:!0}),console.log(o._$zMarked$S_,o._$zUnmarked$S_,o._$_zUnder$S_,o._$_zUnder$S_,o._$zDefined$S_,"_$zDefined$S_"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
var o={o:1,i:2,U:3};Object.defineProperty(o,"m",{value:4,enumerable:!0}),console.log(o.o,o.i,o.U,o.U,o.m,"m"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
var o={o:1,zUnmarked:2,_zUnder:3};Object.defineProperty(o,"zDefined",{value:4,enumerable:!0}),console.log(o.o,o.zUnmarked,o._zUnder,o._zUnder,o.zDefined,"zDefined"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
var o={o:1,i:2,U:3};Object.defineProperty(o,"m",{value:4,enumerable:!0}),console.log(o.o,o.i,o.U,o._zUnder,o.m,"m"in o);
```

## prints {"mode":"copy"}: code

```
var o = { /*@__MANGLE_PROP__*/ zMarked: 1, zUnmarked: 2, _zUnder: 3 }; Object.defineProperty(o, "zDefined", { value: 4, enumerable: true }); console.log(o.zMarked, o.zUnmarked, o._zUnder, o["_zUnder"], o.zDefined, "zDefined" in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
var o={o:1,i:2,U:3};Object.defineProperty(o,"m",{value:4,enumerable:!0}),console.log(o.o,o.i,o.U,o.U,o.m,"m"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{}}}}: code

```
var o={o:1,i:2,_zUnder:3};Object.defineProperty(o,"U",{value:4,enumerable:!0}),console.log(o.o,o.i,o._zUnder,o._zUnder,o.U,"U"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{}}}}: code

```
var o={o:1,i:2,U:3};Object.defineProperty(o,"m",{value:4,enumerable:!0}),console.log(o.o,o.i,o.U,o._zUnder,o.m,"m"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
var o={o:1,zUnmarked:2,i:3};Object.defineProperty(o,"zDefined",{value:4,enumerable:!0}),console.log(o.o,o.zUnmarked,o.i,o.i,o.zDefined,"zDefined"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{}}}}: code

```
var o={o:1,zUnmarked:2,_zUnder:3};Object.defineProperty(o,"zDefined",{value:4,enumerable:!0}),console.log(o.o,o.zUnmarked,o._zUnder,o._zUnder,o.zDefined,"zDefined"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
var o={_$zMarked$_:1,_$zUnmarked$_:2,_$_zUnder$_:3};Object.defineProperty(o,"_$zDefined$_",{value:4,enumerable:!0}),console.log(o._$zMarked$_,o._$zUnmarked$_,o._$_zUnder$_,o._$_zUnder$_,o._$zDefined$_,"_$zDefined$_"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
var o={_$zMarked$S_:1,_$zUnmarked$S_:2,_$_zUnder$S_:3};Object.defineProperty(o,"_$zDefined$S_",{value:4,enumerable:!0}),console.log(o._$zMarked$S_,o._$zUnmarked$S_,o._$_zUnder$S_,o._$_zUnder$S_,o._$zDefined$S_,"_$zDefined$S_"in o);
```
