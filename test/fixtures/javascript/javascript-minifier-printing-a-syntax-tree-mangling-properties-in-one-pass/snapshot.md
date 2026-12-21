## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,16] :[16,17] num[18,19] ,[19,20] string[21,29|22,28]="zGamma" :[29,30] num[31,32] ,[32,33] num[34,35] :[35,36] string[37,43|38,42]="four" ,[43,44] name[45,52] :[52,53] {[54,55] name[56,61] :[61,62] num[63,64] }[65,66] }[67,68] ;[68,69] name[70,71] .[71,72] name[72,78] =[79,80] name[81,82] .[82,83] name[83,89] +/-[90,91] num[92,93] ;[93,94] name[95,96] [[96,97] string[97,107|98,106]="zEpsilon" ][107,108] =[109,110] num[111,112] ;[112,113] name[114,121] .[121,122] name[122,125] ([125,126] name[126,127] .[127,128] name[128,134] ,[134,135] name[136,137] .[137,138] name[138,144] ,[144,145] name[146,147] [[147,148] num[148,149] ][149,150] ,[150,151] name[152,153] .[153,154] name[154,161] .[161,162] name[162,167] ,[167,168] name[169,170] .[170,171] name[171,177] ,[177,178] name[179,180] .[180,181] name[181,189] ,[189,190] string[191,199|192,198]="zDelta" in[200,202] name[203,204] ,[204,205] string[206,213|207,212]="zZeta" in[214,216] name[217,218] )[218,219] ;[219,220] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body[0]: VariableDeclaration[0,69] kind="var"
    declarations: VariableDeclarator[4,68]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,68]
        properties[0]: Property[10,19] kind="init"
          key: Identifier[10,16] name="zAlpha"
          value: Literal[18,19] value=1 raw="1"
        properties[1]: Property[21,32] kind="init"
          key: Literal[21,29] value="zGamma" raw="\"zGamma\""
          value: Literal[31,32] value=3 raw="3"
        properties[2]: Property[34,43] kind="init"
          key: Literal[34,35] value=4 raw="4"
          value: Literal[37,43] value="four" raw="\"four\""
        properties[3]: Property[45,66] kind="init"
          key: Identifier[45,52] name="zNested"
          value: ObjectExpression[54,66]
            properties: Property[56,64] kind="init"
              key: Identifier[56,61] name="zDeep"
              value: Literal[63,64] value=5 raw="5"
  body[1]: ExpressionStatement[70,94]
    expression: AssignmentExpression[70,93] operator="="
      left: MemberExpression[70,78]
        object: Identifier[70,71] name="o"
        property: Identifier[72,78] name="zDelta"
      right: BinaryExpression[81,93] operator="+"
        left: MemberExpression[81,89]
          object: Identifier[81,82] name="o"
          property: Identifier[83,89] name="zAlpha"
        right: Literal[92,93] value=1 raw="1"
  body[2]: ExpressionStatement[95,113]
    expression: AssignmentExpression[95,112] operator="="
      left: MemberExpression[95,108] computed
        object: Identifier[95,96] name="o"
        property: Literal[97,107] value="zEpsilon" raw="\"zEpsilon\""
      right: Literal[111,112] value=6 raw="6"
  body[3]: ExpressionStatement[114,220]
    expression: CallExpression[114,219]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments[0]: MemberExpression[126,134]
        object: Identifier[126,127] name="o"
        property: Identifier[128,134] name="zAlpha"
      arguments[1]: MemberExpression[136,144]
        object: Identifier[136,137] name="o"
        property: Identifier[138,144] name="zGamma"
      arguments[2]: MemberExpression[146,150] computed
        object: Identifier[146,147] name="o"
        property: Literal[148,149] value=4 raw="4"
      arguments[3]: MemberExpression[152,167]
        object: MemberExpression[152,161]
          object: Identifier[152,153] name="o"
          property: Identifier[154,161] name="zNested"
        property: Identifier[162,167] name="zDeep"
      arguments[4]: MemberExpression[169,177]
        object: Identifier[169,170] name="o"
        property: Identifier[171,177] name="zDelta"
      arguments[5]: MemberExpression[179,189]
        object: Identifier[179,180] name="o"
        property: Identifier[181,189] name="zEpsilon"
      arguments[6]: BinaryExpression[191,204] operator="in"
        left: Literal[191,199] value="zDelta" raw="\"zDelta\""
        right: Identifier[203,204] name="o"
      arguments[7]: BinaryExpression[206,218] operator="in"
        left: Literal[206,213] value="zZeta" raw="\"zZeta\""
        right: Identifier[217,218] name="o"
```

## prints {"mode":"beautify"}: code

```
var o = { zAlpha: 1, zGamma: 3, 4: "four", zNested: { zDeep: 5 } };
o.zDelta = o.zAlpha + 1;
o["zEpsilon"] = 6;
console.log(
  o.zAlpha,
  o.zGamma,
  o[4],
  o.zNested.zDeep,
  o.zDelta,
  o.zEpsilon,
  "zDelta" in o,
  "zZeta" in o
);
```

## prints {"mode":"minify"}: code

```
var o={zAlpha:1,zGamma:3,4:"four",zNested:{zDeep:5}};o.zDelta=o.zAlpha+1;o["zEpsilon"]=6;console.log(o.zAlpha,o.zGamma,o[4],o.zNested.zDeep,o.zDelta,o.zEpsilon,"zDelta"in o,"zZeta"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
var o={o:1,D:3,4:"four",i:{m:5}};o.A=o.o+1,o.G=6,console.log(o.o,o.D,o[4],o.i.m,o.A,o.G,"A"in o,"N"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
var o={o:1,zGamma:3,4:"four",D:{i:5}};o.m=o.o+1,o.zEpsilon=6,console.log(o.o,o.zGamma,o[4],o.D.i,o.m,o.zEpsilon,"m"in o,"A"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
var o={zAlpha:1,o:3,4:"four",D:{i:5}};o.m=o.zAlpha+1,o.A=6,console.log(o.zAlpha,o.o,o[4],o.D.i,o.m,o.A,"m"in o,"G"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
var o={o:1,zGamma:3,4:"four",zNested:{zDeep:5}};o.zDelta=o.o+1,o.zEpsilon=6,console.log(o.o,o.zGamma,o[4],o.zNested.zDeep,o.zDelta,o.zEpsilon,"zDelta"in o,"zZeta"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
var o={_$zAlpha$_:1,_$zGamma$_:3,4:"four",_$zNested$_:{_$zDeep$_:5}};o._$zDelta$_=o._$zAlpha$_+1,o._$zEpsilon$_=6,console.log(o._$zAlpha$_,o._$zGamma$_,o[4],o._$zNested$_._$zDeep$_,o._$zDelta$_,o._$zEpsilon$_,"_$zDelta$_"in o,"_$zZeta$_"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
var o={_$zAlpha$S_:1,_$zGamma$S_:3,4:"four",_$zNested$S_:{_$zDeep$S_:5}};o._$zDelta$S_=o._$zAlpha$S_+1,o._$zEpsilon$S_=6,console.log(o._$zAlpha$S_,o._$zGamma$S_,o[4],o._$zNested$S_._$zDeep$S_,o._$zDelta$S_,o._$zEpsilon$S_,"_$zDelta$S_"in o,"_$zZeta$S_"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
var o={o:1,D:3,4:"four",i:{m:5}};o.A=o.o+1,o.G=6,console.log(o.o,o.D,o[4],o.i.m,o.A,o.G,"A"in o,"N"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
var o={zAlpha:1,zGamma:3,4:"four",zNested:{zDeep:5}};o.zDelta=o.zAlpha+1,o.zEpsilon=6,console.log(o.zAlpha,o.zGamma,o[4],o.zNested.zDeep,o.zDelta,o.zEpsilon,"zDelta"in o,"zZeta"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
var o={o:1,zGamma:3,4:"four",D:{i:5}};o.m=o.o+1,o.zEpsilon=6,console.log(o.o,o.A,o[4],o.D.i,o.m,o.G,"m"in o,"N"in o);
```

## prints {"mode":"copy"}: code

```
var o = { zAlpha: 1, "zGamma": 3, 4: "four", zNested: { zDeep: 5 } }; o.zDelta = o.zAlpha + 1; o["zEpsilon"] = 6; console.log(o.zAlpha, o.zGamma, o[4], o.zNested.zDeep, o.zDelta, o.zEpsilon, "zDelta" in o, "zZeta" in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
var o={o:1,D:3,4:"four",i:{m:5}};o.A=o.o+1,o.G=6,console.log(o.o,o.D,o[4],o.i.m,o.A,o.G,"A"in o,"N"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{}}}}: code

```
var o={o:1,zGamma:3,4:"four",D:{i:5}};o.m=o.o+1,o.zEpsilon=6,console.log(o.o,o.zGamma,o[4],o.D.i,o.m,o.zEpsilon,"m"in o,"A"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{}}}}: code

```
var o={o:1,zGamma:3,4:"four",D:{i:5}};o.m=o.o+1,o.zEpsilon=6,console.log(o.o,o.A,o[4],o.D.i,o.m,o.G,"m"in o,"N"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{}}}}: code

```
var o={zAlpha:1,o:3,4:"four",D:{i:5}};o.m=o.zAlpha+1,o.A=6,console.log(o.zAlpha,o.o,o[4],o.D.i,o.m,o.A,"m"in o,"G"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
var o={zAlpha:1,zGamma:3,4:"four",zNested:{zDeep:5}};o.zDelta=o.zAlpha+1,o.zEpsilon=6,console.log(o.zAlpha,o.zGamma,o[4],o.zNested.zDeep,o.zDelta,o.zEpsilon,"zDelta"in o,"zZeta"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{}}}}: code

```
var o={o:1,zGamma:3,4:"four",zNested:{zDeep:5}};o.zDelta=o.o+1,o.zEpsilon=6,console.log(o.o,o.zGamma,o[4],o.zNested.zDeep,o.zDelta,o.zEpsilon,"zDelta"in o,"zZeta"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
var o={_$zAlpha$_:1,_$zGamma$_:3,4:"four",_$zNested$_:{_$zDeep$_:5}};o._$zDelta$_=o._$zAlpha$_+1,o._$zEpsilon$_=6,console.log(o._$zAlpha$_,o._$zGamma$_,o[4],o._$zNested$_._$zDeep$_,o._$zDelta$_,o._$zEpsilon$_,"_$zDelta$_"in o,"_$zZeta$_"in o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
var o={_$zAlpha$S_:1,_$zGamma$S_:3,4:"four",_$zNested$S_:{_$zDeep$S_:5}};o._$zDelta$S_=o._$zAlpha$S_+1,o._$zEpsilon$S_=6,console.log(o._$zAlpha$S_,o._$zGamma$S_,o[4],o._$zNested$S_._$zDeep$S_,o._$zDelta$S_,o._$zEpsilon$S_,"_$zDelta$S_"in o,"_$zZeta$S_"in o);
```
