## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] name[19,25] =[26,27] num[28,29] ,[29,30] name[31,36] =[37,38] {[39,40] name[41,47] :[47,48] num[49,50] }[51,52] ;[52,53] function[54,62] name[63,64] ([64,65] {[65,66] name[67,73] =[74,75] num[76,77] ,[77,78] name[79,84] :[84,85] name[86,87] }[88,89] )[89,90] {[91,92] return[93,99] name[100,106] +/-[107,108] name[109,110] ;[110,111] }[112,113] var[114,117] name[118,119] =[120,121] {[122,123] name[124,130] ,[130,131] name[132,137] ,[137,138] name[139,143] ([143,144] )[144,145] {[146,147] return[148,154] this[155,159] .[159,160] name[160,166] ;[166,167] }[168,169] }[170,171] ;[171,172] name[173,180] .[180,181] name[181,184] ([184,185] name[185,186] .[186,187] name[187,193] ,[193,194] name[195,196] .[196,197] name[197,202] .[202,203] name[203,209] ,[209,210] name[211,212] .[212,213] name[213,217] ([217,218] )[218,219] ,[219,220] name[221,222] ([222,223] {[223,224] name[225,231] :[231,232] num[233,234] ,[234,235] name[236,241] :[241,242] num[243,244] }[245,246] )[246,247] ,[247,248] name[249,250] ([250,251] {[251,252] name[253,258] :[258,259] num[260,261] }[262,263] )[263,264] )[264,265] ;[265,266] }[267,268] )[268,269] ([269,270] )[270,271] ;[271,272] end=272
```

## parses: tree

```
Program[0,272] sourceType="module"
  body: ExpressionStatement[0,272]
    expression: CallExpression[0,271]
      callee: FunctionExpression[1,268]
        body: BlockStatement[13,268]
          body[0]: VariableDeclaration[15,53] kind="var"
            declarations[0]: VariableDeclarator[19,29]
              id: Identifier[19,25] name="zAlpha"
              init: Literal[28,29] value=1 raw="1"
            declarations[1]: VariableDeclarator[31,52]
              id: Identifier[31,36] name="zBeta"
              init: ObjectExpression[39,52]
                properties: Property[41,50] kind="init"
                  key: Identifier[41,47] name="zAlpha"
                  value: Literal[49,50] value=2 raw="2"
          body[1]: FunctionDeclaration[54,113]
            id: Identifier[63,64] name="h"
            params: ObjectPattern[65,89]
              properties[0]: Property[67,77] shorthand kind="init"
                key: Identifier[67,73] name="zAlpha"
                value: AssignmentPattern[67,77]
                  left: Identifier[67,73] name="zAlpha"
                  right: Literal[76,77] value=3 raw="3"
              properties[1]: Property[79,87] kind="init"
                key: Identifier[79,84] name="zBeta"
                value: Identifier[86,87] name="g"
            body: BlockStatement[91,113]
              body: ReturnStatement[93,111]
                argument: BinaryExpression[100,110] operator="+"
                  left: Identifier[100,106] name="zAlpha"
                  right: Identifier[109,110] name="g"
          body[2]: VariableDeclaration[114,172] kind="var"
            declarations: VariableDeclarator[118,171]
              id: Identifier[118,119] name="o"
              init: ObjectExpression[122,171]
                properties[0]: Property[124,130] shorthand kind="init"
                  key: Identifier[124,130] name="zAlpha"
                  value: Identifier[124,130] name="zAlpha"
                properties[1]: Property[132,137] shorthand kind="init"
                  key: Identifier[132,137] name="zBeta"
                  value: Identifier[132,137] name="zBeta"
                properties[2]: Property[139,169] method kind="init"
                  key: Identifier[139,143] name="zSum"
                  value: FunctionExpression[143,169]
                    body: BlockStatement[146,169]
                      body: ReturnStatement[148,167]
                        argument: MemberExpression[155,166]
                          object: ThisExpression[155,159]
                          property: Identifier[160,166] name="zAlpha"
          body[3]: ExpressionStatement[173,266]
            expression: CallExpression[173,265]
              callee: MemberExpression[173,184]
                object: Identifier[173,180] name="console"
                property: Identifier[181,184] name="log"
              arguments[0]: MemberExpression[185,193]
                object: Identifier[185,186] name="o"
                property: Identifier[187,193] name="zAlpha"
              arguments[1]: MemberExpression[195,209]
                object: MemberExpression[195,202]
                  object: Identifier[195,196] name="o"
                  property: Identifier[197,202] name="zBeta"
                property: Identifier[203,209] name="zAlpha"
              arguments[2]: CallExpression[211,219]
                callee: MemberExpression[211,217]
                  object: Identifier[211,212] name="o"
                  property: Identifier[213,217] name="zSum"
              arguments[3]: CallExpression[221,247]
                callee: Identifier[221,222] name="h"
                arguments: ObjectExpression[223,246]
                  properties[0]: Property[225,234] kind="init"
                    key: Identifier[225,231] name="zAlpha"
                    value: Literal[233,234] value=4 raw="4"
                  properties[1]: Property[236,244] kind="init"
                    key: Identifier[236,241] name="zBeta"
                    value: Literal[243,244] value=5 raw="5"
              arguments[4]: CallExpression[249,264]
                callee: Identifier[249,250] name="h"
                arguments: ObjectExpression[251,263]
                  properties: Property[253,261] kind="init"
                    key: Identifier[253,258] name="zBeta"
                    value: Literal[260,261] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var zAlpha = 1, zBeta = { zAlpha: 2 };
    function h({ zAlpha = 3, zBeta: g }) {
      return zAlpha + g;
    }
    var o = {
      zAlpha: zAlpha,
      zBeta: zBeta,
      zSum() {
        return this.zAlpha;
      },
    };
    console.log(
      o.zAlpha,
      o.zBeta.zAlpha,
      o.zSum(),
      h({ zAlpha: 4, zBeta: 5 }),
      h({ zBeta: 6 })
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var zAlpha=1,zBeta={zAlpha:2};function h({zAlpha=3,zBeta:g}){return zAlpha+g}var o={zAlpha:zAlpha,zBeta:zBeta,zSum(){return this.zAlpha}};console.log(o.zAlpha,o.zBeta.zAlpha,o.zSum(),h({zAlpha:4,zBeta:5}),h({zBeta:6}))})();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
!function(){function a({o:a=3,A:z}){return a+z}var z={o:1,A:{o:2},u(){return this.o}};console.log(z.o,z.A.o,z.u(),a({o:4,A:5}),a({A:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
!function(){function a({o:a=3,A:z}){return a+z}var z={o:1,A:{o:2},u(){return this.o}};console.log(z.o,z.A.o,z.u(),a({o:4,A:5}),a({A:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
!function(){function a({o:a=3,A:z}){return a+z}var z={o:1,A:{o:2},u(){return this.o}};console.log(z.o,z.A.o,z.u(),a({o:4,A:5}),a({A:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
!function(){function a({zAlpha:a=3,o:z}){return a+z}var z={zAlpha:1,o:{zAlpha:2},A(){return this.zAlpha}};console.log(z.zAlpha,z.o.zAlpha,z.A(),a({zAlpha:4,o:5}),a({o:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
!function(){function a({o:a=3,zBeta:z}){return a+z}var z={o:1,zBeta:{o:2},zSum(){return this.o}};console.log(z.o,z.zBeta.o,z.zSum(),a({o:4,zBeta:5}),a({zBeta:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
!function(){function a({_$zAlpha$_:a=3,_$zBeta$_:z}){return a+z}var z={_$zAlpha$_:1,_$zBeta$_:{_$zAlpha$_:2},_$zSum$_(){return this._$zAlpha$_}};console.log(z._$zAlpha$_,z._$zBeta$_._$zAlpha$_,z._$zSum$_(),a({_$zAlpha$_:4,_$zBeta$_:5}),a({_$zBeta$_:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
!function(){function a({_$zAlpha$S_:a=3,_$zBeta$S_:z}){return a+z}var z={_$zAlpha$S_:1,_$zBeta$S_:{_$zAlpha$S_:2},_$zSum$S_(){return this._$zAlpha$S_}};console.log(z._$zAlpha$S_,z._$zBeta$S_._$zAlpha$S_,z._$zSum$S_(),a({_$zAlpha$S_:4,_$zBeta$S_:5}),a({_$zBeta$S_:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
!function(){function a({o:a=3,A:z}){return a+z}var z={o:1,A:{o:2},u(){return this.o}};console.log(z.o,z.A.o,z.u(),a({o:4,A:5}),a({A:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
!function(){function a({zAlpha:a=3,zBeta:z}){return a+z}var z={zAlpha:1,zBeta:{zAlpha:2},zSum(){return this.zAlpha}};console.log(z.zAlpha,z.zBeta.zAlpha,z.zSum(),a({zAlpha:4,zBeta:5}),a({zBeta:6}))}();
```

## prints {"mode":"copy"}: code

```
(function () { var zAlpha = 1, zBeta = { zAlpha: 2 }; function h({ zAlpha = 3, zBeta: g }) { return zAlpha + g; } var o = { zAlpha, zBeta, zSum() { return this.zAlpha; } }; console.log(o.zAlpha, o.zBeta.zAlpha, o.zSum(), h({ zAlpha: 4, zBeta: 5 }), h({ zBeta: 6 })); })();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
!function(){function a({o:a=3,A:z}){return a+z}var z={o:1,A:{o:2},u(){return this.o}};console.log(z.o,z.A.o,z.u(),a({o:4,A:5}),a({A:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{}}}}: code

```
!function(){function a({zAlpha:a=3,o:z}){return a+z}var z={zAlpha:1,o:{zAlpha:2},A(){return this.zAlpha}};console.log(z.zAlpha,z.o.zAlpha,z.A(),a({zAlpha:4,o:5}),a({o:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
!function(){function a({zAlpha:a=3,zBeta:z}){return a+z}var z={zAlpha:1,zBeta:{zAlpha:2},zSum(){return this.zAlpha}};console.log(z.zAlpha,z.zBeta.zAlpha,z.zSum(),a({zAlpha:4,zBeta:5}),a({zBeta:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{}}}}: code

```
!function(){function a({o:a=3,zBeta:z}){return a+z}var z={o:1,zBeta:{o:2},zSum(){return this.o}};console.log(z.o,z.zBeta.o,z.zSum(),a({o:4,zBeta:5}),a({zBeta:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
!function(){function a({_$zAlpha$_:a=3,_$zBeta$_:z}){return a+z}var z={_$zAlpha$_:1,_$zBeta$_:{_$zAlpha$_:2},_$zSum$_(){return this._$zAlpha$_}};console.log(z._$zAlpha$_,z._$zBeta$_._$zAlpha$_,z._$zSum$_(),a({_$zAlpha$_:4,_$zBeta$_:5}),a({_$zBeta$_:6}))}();
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
!function(){function a({_$zAlpha$S_:a=3,_$zBeta$S_:z}){return a+z}var z={_$zAlpha$S_:1,_$zBeta$S_:{_$zAlpha$S_:2},_$zSum$S_(){return this._$zAlpha$S_}};console.log(z._$zAlpha$S_,z._$zBeta$S_._$zAlpha$S_,z._$zSum$S_(),a({_$zAlpha$S_:4,_$zBeta$S_:5}),a({_$zBeta$S_:6}))}();
```
