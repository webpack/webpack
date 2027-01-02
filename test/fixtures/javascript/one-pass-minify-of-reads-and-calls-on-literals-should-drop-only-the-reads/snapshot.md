## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ;[3,4] name[5,6] ([6,7] )[7,8] .[8,9] name[9,10] ;[10,11] null[12,16] .[16,17] name[17,18] ;[18,19] ([20,21] void[21,25] num[26,27] )[27,28] .[28,29] name[29,30] ;[30,31] name[32,41] .[41,42] name[42,43] ;[43,44] name[45,46] ([46,47] )[47,48] [[48,49] name[49,50] ([50,51] )[51,52] ][52,53] ;[53,54] ([55,56] {[56,57] name[58,61] name[62,63] ([63,64] )[64,65] {[66,67] name[68,75] .[75,76] name[76,79] ([79,80] num[80,81] )[81,82] }[83,84] }[85,86] )[86,87] .[87,88] name[88,89] ;[89,90] ([91,92] name[92,93] ||[94,96] name[97,98] )[98,99] .[99,100] name[100,101] ;[101,102] ([103,104] name[104,105] ?[106,107] name[108,109] :[110,111] name[112,113] )[113,114] .[114,115] name[115,116] ;[116,117] ([118,119] name[119,120] ,[120,121] name[122,123] ([123,124] )[124,125] )[125,126] .[126,127] name[127,128] ;[128,129] name[130,131] ?.[131,133] name[133,134] ;[134,135] [[136,137] ][137,138] .[138,139] name[139,145] ;[145,146] ([147,148] function[148,156] ([157,158] )[158,159] {[160,161] }[161,162] )[162,163] .[163,164] name[164,168] ;[168,169] ([170,171] {[171,172] }[172,173] )[173,174] .[174,175] name[175,176] ;[176,177] string[178,181|179,180]="v" .[181,182] name[182,188] ;[188,189] ([190,191] name[191,192] =[193,194] name[195,196] ([196,197] )[197,198] )[198,199] .[199,200] name[200,201] ;[201,202] ([203,204] name[204,205] ([205,206] )[206,207] ?.[207,209] name[209,210] )[210,211] .[211,212] name[212,213] ;[213,214] ([215,216] {[216,217] ...[218,221] name[221,222] }[223,224] )[224,225] .[225,226] name[226,227] ;[227,228] end=229
```

## parses: tree

```
Program[0,229] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: MemberExpression[0,3]
      object: Identifier[0,1] name="a"
      property: Identifier[2,3] name="b"
  body[1]: ExpressionStatement[5,11]
    expression: MemberExpression[5,10]
      object: CallExpression[5,8]
        callee: Identifier[5,6] name="c"
      property: Identifier[9,10] name="d"
  body[2]: ExpressionStatement[12,19]
    expression: MemberExpression[12,18]
      object: Literal[12,16] raw="null"
      property: Identifier[17,18] name="e"
  body[3]: ExpressionStatement[20,31]
    expression: MemberExpression[20,30]
      object: UnaryExpression[21,27] prefix operator="void"
        argument: Literal[26,27] value=0 raw="0"
      property: Identifier[29,30] name="f"
  body[4]: ExpressionStatement[32,44]
    expression: MemberExpression[32,43]
      object: Identifier[32,41] name="undefined"
      property: Identifier[42,43] name="g"
  body[5]: ExpressionStatement[45,54]
    expression: MemberExpression[45,53] computed
      object: CallExpression[45,48]
        callee: Identifier[45,46] name="x"
      property: CallExpression[49,52]
        callee: Identifier[49,50] name="y"
  body[6]: ExpressionStatement[55,90]
    expression: MemberExpression[55,89]
      object: ObjectExpression[56,86]
        properties: Property[58,84] kind="get"
          key: Identifier[62,63] name="h"
          value: FunctionExpression[63,84]
            body: BlockStatement[66,84]
              body: ExpressionStatement[68,82]
                expression: CallExpression[68,82]
                  callee: MemberExpression[68,79]
                    object: Identifier[68,75] name="console"
                    property: Identifier[76,79] name="log"
                  arguments: Literal[80,81] value=1 raw="1"
      property: Identifier[88,89] name="h"
  body[7]: ExpressionStatement[91,102]
    expression: MemberExpression[91,101]
      object: LogicalExpression[92,98] operator="||"
        left: Identifier[92,93] name="i"
        right: Identifier[97,98] name="j"
      property: Identifier[100,101] name="k"
  body[8]: ExpressionStatement[103,117]
    expression: MemberExpression[103,116]
      object: ConditionalExpression[104,113]
        test: Identifier[104,105] name="l"
        consequent: Identifier[108,109] name="m"
        alternate: Identifier[112,113] name="n"
      property: Identifier[115,116] name="o"
  body[9]: ExpressionStatement[118,129]
    expression: MemberExpression[118,128]
      object: SequenceExpression[119,125]
        expressions[0]: Identifier[119,120] name="p"
        expressions[1]: CallExpression[122,125]
          callee: Identifier[122,123] name="q"
      property: Identifier[127,128] name="r"
  body[10]: ExpressionStatement[130,135]
    expression: ChainExpression[130,134]
      expression: MemberExpression[130,134] optional
        object: Identifier[130,131] name="s"
        property: Identifier[133,134] name="t"
  body[11]: ExpressionStatement[136,146]
    expression: MemberExpression[136,145]
      object: ArrayExpression[136,138]
      property: Identifier[139,145] name="length"
  body[12]: ExpressionStatement[147,169]
    expression: MemberExpression[147,168]
      object: FunctionExpression[148,162]
        body: BlockStatement[160,162]
      property: Identifier[164,168] name="name"
  body[13]: ExpressionStatement[170,177]
    expression: MemberExpression[170,176]
      object: ObjectExpression[171,173]
      property: Identifier[175,176] name="u"
  body[14]: ExpressionStatement[178,189]
    expression: MemberExpression[178,188]
      object: Literal[178,181] value="v" raw="\"v\""
      property: Identifier[182,188] name="length"
  body[15]: ExpressionStatement[190,202]
    expression: MemberExpression[190,201]
      object: AssignmentExpression[191,198] operator="="
        left: Identifier[191,192] name="a"
        right: CallExpression[195,198]
          callee: Identifier[195,196] name="f"
      property: Identifier[200,201] name="b"
  body[16]: ExpressionStatement[203,214]
    expression: MemberExpression[203,213]
      object: ChainExpression[204,210]
        expression: MemberExpression[204,210] optional
          object: CallExpression[204,207]
            callee: Identifier[204,205] name="x"
          property: Identifier[209,210] name="y"
      property: Identifier[212,213] name="z"
  body[17]: ExpressionStatement[215,228]
    expression: MemberExpression[215,227]
      object: ObjectExpression[216,224]
        properties: SpreadElement[218,222]
          argument: Identifier[221,222] name="w"
      property: Identifier[226,227] name="v"
```

## prints {"mode":"beautify"}: code

```
a.b;
c().d;
null.e;
(void 0).f;
undefined.g;
x()[y()];
(
  {
    get h() {
      console.log(1);
    }
  }
).h;
(i || j).k;
(l ? m : n).o;
(p, q()).r;
s?.t;
[].length;
(function () {}).name;
({}).u;
"v".length;
(a = f()).b;
(x()?.y).z;
({ ...w }).v;
```

## prints {"mode":"minify"}: code

```
a.b;c().d;null.e;(void 0).f;undefined.g;x()[y()];({get h(){console.log(1)}}).h;(i||j).k;(l?m:n).o;(p,q()).r;s?.t;[].length;(function(){}).name;({}).u;"v".length;(a=f()).b;(x()?.y).z;({...w}).v;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a.b;c().d;null.e;(void 0).f;(void 0).g;x()[y()];({get h(){console.log(1)}}).h;(i||j).k;(l?m:n).o;p;q().r;s?.t;(a=f()).b;(x()?.y).z;({...w}).v;
```

## prints {"mode":"minify","compress":{"pure_getters":"strict"},"mangle":false}: code

```
a.b;c().d;null.e;(void 0).f;(void 0).g;x()[y()];({get h(){console.log(1)}}).h;(i||j).k;(l?m:n).o;p;q().r;s?.t;(a=f()).b;(x()?.y).z;({...w}).v;
```

## prints {"mode":"minify","compress":{"pureGetters":true},"mangle":false}: code

```
a,c(),null.e,(void 0).f,(void 0).g,x()[y()],i||j,l?m:n,p,q(),s?.t,a=f(),x(),{...w};
```

## prints {"mode":"minify","compress":{"pure_getters":false},"mangle":false}: code

```
a.b,c().d,null.e,(void 0).f,(void 0).g,x()[y()],{get h(){console.log(1)}}.h,(i||j).k,(l?m:n).o,p,q().r,s?.t,function(){}.name,{}.u,(a=f()).b,(x()?.y).z,{...w}.v;
```

## prints {"mode":"copy"}: code

```
a.b; c().d; null.e; (void 0).f; undefined.g; x()[y()]; ({ get h() { console.log(1) } }).h; (i || j).k; (l ? m : n).o; (p, q()).r; s?.t; [].length; (function () {}).name; ({}).u; "v".length; (a = f()).b; (x()?.y).z; ({ ...w }).v;

```
