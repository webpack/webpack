## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,15] ,[15,16] void[16,20] {[20,21] name[21,22] :[22,23] name[23,24] ([24,25] )[25,26] }[26,27] .[27,28] name[28,29] ;[29,30] name[31,32] ,[32,33] void[33,37] [[37,38] name[38,39] ([39,40] )[40,41] ,[41,42] ,[42,43] name[43,44] ([44,45] )[45,46] ][46,47] [[47,48] num[48,49] ][49,50] ;[50,51] name[52,53] ,[53,54] void[54,58] [[58,59] name[59,60] ([60,61] )[61,62] ,[62,63] name[63,64] ([64,65] )[65,66] ][66,67] [[67,68] num[68,69] ][69,70] ;[70,71] comment[72,87|74,85|72,74]/* name[87,88] ,[88,89] void[89,93] {[93,94] name[94,95] :[95,96] name[96,97] ([97,98] )[98,99] }[99,100] .[100,101] name[101,102] ;[102,103] name[104,111] .[111,112] name[112,115] ([115,116] function[116,124] ([124,125] )[125,126] {[126,127] return[127,133] this[134,138] ==/!=/===/!==[138,141] void[141,145] num[146,147] }[147,148] ([148,149] )[149,150] )[150,151] ;[151,152] end=153
```

## parses: tree

```
Program[0,153] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,30]
    expression: SequenceExpression[14,29]
      expressions[0]: Identifier[14,15] name="x"
      expressions[1]: UnaryExpression[16,29] prefix operator="void"
        argument: MemberExpression[20,29]
          object: ObjectExpression[20,27]
            properties: Property[21,26] kind="init"
              key: Identifier[21,22] name="a"
              value: CallExpression[23,26]
                callee: Identifier[23,24] name="g"
          property: Identifier[28,29] name="b"
  body[2]: ExpressionStatement[31,51]
    expression: SequenceExpression[31,50]
      expressions[0]: Identifier[31,32] name="x"
      expressions[1]: UnaryExpression[33,50] prefix operator="void"
        argument: MemberExpression[37,50] computed
          object: ArrayExpression[37,47]
            elements[0]: CallExpression[38,41]
              callee: Identifier[38,39] name="g"
            elements[1]: null
            elements[2]: CallExpression[43,46]
              callee: Identifier[43,44] name="h"
          property: Literal[48,49] value=1 raw="1"
  body[3]: ExpressionStatement[52,71]
    expression: SequenceExpression[52,70]
      expressions[0]: Identifier[52,53] name="x"
      expressions[1]: UnaryExpression[54,70] prefix operator="void"
        argument: MemberExpression[58,70] computed
          object: ArrayExpression[58,67]
            elements[0]: CallExpression[59,62]
              callee: Identifier[59,60] name="g"
            elements[1]: CallExpression[63,66]
              callee: Identifier[63,64] name="h"
          property: Literal[68,69] value=3 raw="3"
  body[4]: ExpressionStatement[87,103]
    expression: SequenceExpression[87,102]
      expressions[0]: Identifier[87,88] name="x"
      expressions[1]: UnaryExpression[89,102] prefix operator="void"
        argument: MemberExpression[93,102]
          object: ObjectExpression[93,100]
            properties: Property[94,99] kind="init"
              key: Identifier[94,95] name="a"
              value: CallExpression[96,99]
                callee: Identifier[96,97] name="g"
          property: Identifier[101,102] name="b"
  body[5]: ExpressionStatement[104,152]
    expression: CallExpression[104,151]
      callee: MemberExpression[104,115]
        object: Identifier[104,111] name="console"
        property: Identifier[112,115] name="log"
      arguments: CallExpression[116,150]
        callee: FunctionExpression[116,148]
          body: BlockStatement[126,148]
            body: ReturnStatement[127,147]
              argument: BinaryExpression[134,147] operator="==="
                left: ThisExpression[134,138]
                right: UnaryExpression[141,147] prefix operator="void"
                  argument: Literal[146,147] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
"use strict";
x, void { a: g() }.b;
x, void [g(), , h()][1];
x, void [g(), h()][3];
x, void { a: g() }.b;
console.log(
  function () {
    return this === void 0;
  }()
);
```

## prints {"mode":"minify"}: code

```
"use strict";x,void{a:g()}.b;x,void[g(),,h()][1];x,void[g(),h()][3];x,void{a:g()}.b;console.log(function(){return this===void 0}());
```

## prints {"mode":"copy"}: code

```
"use strict";
x,void{a:g()}.b;
x,void[g(),,h()][1];
x,void[g(),h()][3];
/*! license1 */x,void{a:g()}.b;
console.log(function(){return this===void 0}());

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
"use strict";x,g(),x,g(),h();x,g(),h();
/*! license1 */x,g();console.log(function(){return this===void 0}());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
"use strict";x,void void g(),x,void[g(),,h()][1];x,void[g(),h()][3];
/*! license1 */x,void void g();console.log(function(){return this===void 0}());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module"}: code

```
x,g(),x,g(),h();x,g(),h();
/*! license1 */x,g();console.log(function(){return this===void 0}());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":true,"sourceType":"module"}: code

```
x,void void g(),x,void[g(),,h()][1];x,void[g(),h()][3];
/*! license1 */x,void void g();console.log(function(){return this===void 0}());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
"use strict";x,g(),x,g(),h();x,g(),h();
/*! license1 */x,g();console.log(function(){return this===void 0}());
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
x,g(),x,g(),h();x,g(),h();
/*! license1 */x,g();console.log(function(){return this===void 0}());
```
