## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,18] ([18,19] )[19,20] {[21,22] return[23,29] string[30,38|31,37]="custom" ;[38,39] }[40,41] ,[41,42] name[43,50] ([50,51] )[51,52] {[53,54] return[55,61] num[62,64] ;[64,65] }[66,67] ,[67,68] name[69,75] :[75,76] num[77,78] ,[78,79] name[80,84] :[84,85] num[86,87] ,[87,88] name[89,98] :[98,99] num[100,101] }[102,103] ;[103,104] var[105,108] name[109,113] =[114,115] {[116,117] name[118,128] :[128,129] num[130,131] }[132,133] ;[133,134] var[135,138] name[139,140] =[141,142] {[143,144] name[145,154] :[154,155] name[156,160] ,[160,161] name[162,166] :[166,167] num[168,169] }[170,171] ;[171,172] name[173,180] .[180,181] name[181,184] ([184,185] name[185,191] ([191,192] name[192,193] )[193,194] ,[194,195] name[196,197] +/-[198,199] num[200,201] ,[201,202] name[203,204] .[204,205] name[205,211] ,[211,212] name[213,214] .[214,215] name[215,219] ,[219,220] name[221,222] .[222,223] name[223,232] ,[232,233] [[234,235] num[235,236] ,[236,237] num[238,239] ][239,240] .[240,241] name[241,244] ([244,245] function[245,253] ([254,255] name[255,256] )[256,257] {[258,259] return[260,266] name[267,268] *[269,270] num[271,272] ;[272,273] }[274,275] )[275,276] .[276,277] name[277,281] ([281,282] )[282,283] ,[283,284] name[285,286] .[286,287] name[287,297] ,[297,298] name[299,300] .[300,301] name[301,305] ,[305,306] name[307,313] .[313,314] name[314,328] ([328,329] name[329,330] )[330,331] ==/!=/===/!==[332,335] name[336,340] )[340,341] ;[341,342] end=342
```

## parses: tree

```
Program[0,342] sourceType="module"
  body[0]: VariableDeclaration[0,104] kind="var"
    declarations: VariableDeclarator[4,103]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,103]
        properties[0]: Property[10,41] method kind="init"
          key: Identifier[10,18] name="toString"
          value: FunctionExpression[18,41]
            body: BlockStatement[21,41]
              body: ReturnStatement[23,39]
                argument: Literal[30,38] value="custom" raw="\"custom\""
        properties[1]: Property[43,67] method kind="init"
          key: Identifier[43,50] name="valueOf"
          value: FunctionExpression[50,67]
            body: BlockStatement[53,67]
              body: ReturnStatement[55,65]
                argument: Literal[62,64] value=42 raw="42"
        properties[2]: Property[69,78] kind="init"
          key: Identifier[69,75] name="length"
          value: Literal[77,78] value=3 raw="3"
        properties[3]: Property[80,87] kind="init"
          key: Identifier[80,84] name="zLen"
          value: Literal[86,87] value=4 raw="4"
        properties[4]: Property[89,101] kind="init"
          key: Identifier[89,98] name="innerHTML"
          value: Literal[100,101] value=5 raw="5"
  body[1]: VariableDeclaration[105,134] kind="var"
    declarations: VariableDeclarator[109,133]
      id: Identifier[109,113] name="base"
      init: ObjectExpression[116,133]
        properties: Property[118,131] kind="init"
          key: Identifier[118,128] name="zInherited"
          value: Literal[130,131] value=1 raw="1"
  body[2]: VariableDeclaration[135,172] kind="var"
    declarations: VariableDeclarator[139,171]
      id: Identifier[139,140] name="p"
      init: ObjectExpression[143,171]
        properties[0]: Property[145,160] kind="init"
          key: Identifier[145,154] name="__proto__"
          value: Identifier[156,160] name="base"
        properties[1]: Property[162,169] kind="init"
          key: Identifier[162,166] name="zOwn"
          value: Literal[168,169] value=2 raw="2"
  body[3]: ExpressionStatement[173,342]
    expression: CallExpression[173,341]
      callee: MemberExpression[173,184]
        object: Identifier[173,180] name="console"
        property: Identifier[181,184] name="log"
      arguments[0]: CallExpression[185,194]
        callee: Identifier[185,191] name="String"
        arguments: Identifier[192,193] name="o"
      arguments[1]: BinaryExpression[196,201] operator="+"
        left: Identifier[196,197] name="o"
        right: Literal[200,201] value=1 raw="1"
      arguments[2]: MemberExpression[203,211]
        object: Identifier[203,204] name="o"
        property: Identifier[205,211] name="length"
      arguments[3]: MemberExpression[213,219]
        object: Identifier[213,214] name="o"
        property: Identifier[215,219] name="zLen"
      arguments[4]: MemberExpression[221,232]
        object: Identifier[221,222] name="o"
        property: Identifier[223,232] name="innerHTML"
      arguments[5]: CallExpression[234,283]
        callee: MemberExpression[234,281]
          object: CallExpression[234,276]
            callee: MemberExpression[234,244]
              object: ArrayExpression[234,240]
                elements[0]: Literal[235,236] value=1 raw="1"
                elements[1]: Literal[238,239] value=2 raw="2"
              property: Identifier[241,244] name="map"
            arguments: FunctionExpression[245,275]
              params: Identifier[255,256] name="v"
              body: BlockStatement[258,275]
                body: ReturnStatement[260,273]
                  argument: BinaryExpression[267,272] operator="*"
                    left: Identifier[267,268] name="v"
                    right: Literal[271,272] value=2 raw="2"
          property: Identifier[277,281] name="join"
      arguments[6]: MemberExpression[285,297]
        object: Identifier[285,286] name="p"
        property: Identifier[287,297] name="zInherited"
      arguments[7]: MemberExpression[299,305]
        object: Identifier[299,300] name="p"
        property: Identifier[301,305] name="zOwn"
      arguments[8]: BinaryExpression[307,340] operator="==="
        left: CallExpression[307,331]
          callee: MemberExpression[307,328]
            object: Identifier[307,313] name="Object"
            property: Identifier[314,328] name="getPrototypeOf"
          arguments: Identifier[329,330] name="p"
        right: Identifier[336,340] name="base"
```

## prints {"mode":"beautify"}: code

```
var o = {
  toString() {
    return "custom";
  },
  valueOf() {
    return 42;
  },
  length: 3,
  zLen: 4,
  innerHTML: 5,
};
var base = { zInherited: 1 };
var p = { __proto__: base, zOwn: 2 };
console.log(
  String(o),
  o + 1,
  o.length,
  o.zLen,
  o.innerHTML,
  [1, 2].map(function (v) {
    return v * 2;
  })
    .join(),
  p.zInherited,
  p.zOwn,
  Object.getPrototypeOf(p) === base
);
```

## prints {"mode":"minify"}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,zLen:4,innerHTML:5};var base={zInherited:1};var p={__proto__:base,zOwn:2};console.log(String(o),o+1,o.length,o.zLen,o.innerHTML,[1,2].map(function(v){return v*2}).join(),p.zInherited,p.zOwn,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,o:4,innerHTML:5},base={i:1},p={__proto__:base,u:2};console.log(String(o),o+1,o.length,o.o,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p.i,p.u,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,o:4,innerHTML:5},base={i:1},p={__proto__:base,u:2};console.log(String(o),o+1,o.length,o.o,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p.i,p.u,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,o:4,innerHTML:5},base={i:1},p={__proto__:base,u:2};console.log(String(o),o+1,o.length,o.o,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p.i,p.u,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,o:4,innerHTML:5},base={i:1},p={__proto__:base,u:2};console.log(String(o),o+1,o.length,o.o,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p.i,p.u,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,zLen:4,innerHTML:5},base={zInherited:1},p={__proto__:base,zOwn:2};console.log(String(o),o+1,o.length,o.zLen,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p.zInherited,p.zOwn,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,_$zLen$_:4,innerHTML:5},base={_$zInherited$_:1},p={__proto__:base,_$zOwn$_:2};console.log(String(o),o+1,o.length,o._$zLen$_,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p._$zInherited$_,p._$zOwn$_,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,_$zLen$S_:4,innerHTML:5},base={_$zInherited$S_:1},p={__proto__:base,_$zOwn$S_:2};console.log(String(o),o+1,o.length,o._$zLen$S_,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p._$zInherited$S_,p._$zOwn$S_,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,o:4,innerHTML:5},base={i:1},p={__proto__:base,u:2};console.log(String(o),o+1,o.length,o.o,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p.i,p.u,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,zLen:4,innerHTML:5},base={zInherited:1},p={__proto__:base,zOwn:2};console.log(String(o),o+1,o.length,o.zLen,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p.zInherited,p.zOwn,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"copy"}: code

```
var o = { toString() { return "custom"; }, valueOf() { return 42; }, length: 3, zLen: 4, innerHTML: 5 }; var base = { zInherited: 1 }; var p = { __proto__: base, zOwn: 2 }; console.log(String(o), o + 1, o.length, o.zLen, o.innerHTML, [1, 2].map(function (v) { return v * 2; }).join(), p.zInherited, p.zOwn, Object.getPrototypeOf(p) === base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,o:4,innerHTML:5},base={i:1},p={__proto__:base,u:2};console.log(String(o),o+1,o.length,o.o,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p.i,p.u,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,zLen:4,innerHTML:5},base={zInherited:1},p={__proto__:base,zOwn:2};console.log(String(o),o+1,o.length,o.zLen,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p.zInherited,p.zOwn,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,_$zLen$_:4,innerHTML:5},base={_$zInherited$_:1},p={__proto__:base,_$zOwn$_:2};console.log(String(o),o+1,o.length,o._$zLen$_,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p._$zInherited$_,p._$zOwn$_,Object.getPrototypeOf(p)===base);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
var o={toString(){return"custom"},valueOf(){return 42},length:3,_$zLen$S_:4,innerHTML:5},base={_$zInherited$S_:1},p={__proto__:base,_$zOwn$S_:2};console.log(String(o),o+1,o.length,o._$zLen$S_,o.innerHTML,[1,2].map(function(e){return e*2}).join(),p._$zInherited$S_,p._$zOwn$S_,Object.getPrototypeOf(p)===base);
```
