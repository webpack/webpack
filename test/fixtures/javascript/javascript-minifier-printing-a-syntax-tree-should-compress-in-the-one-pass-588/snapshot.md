## tokenizes: tokens

```
([0,1] name[1,2] =>[2,4] name[4,5] +/-[5,6] num[6,7] )[7,8] ([8,9] num[9,10] )[10,11] ;[11,12] ([12,13] ([13,14] name[14,15] ,[15,16] name[16,17] )[17,18] =>[18,20] name[20,21] +/-[21,22] name[22,23] )[23,24] ([24,25] num[25,26] ,[26,27] num[27,28] )[28,29] ;[29,30] ([30,31] name[31,32] =>[32,34] {[34,35] return[35,41] name[42,43] +/-[43,44] num[44,45] }[45,46] )[46,47] ([47,48] num[48,49] )[49,50] ;[50,51] ([51,52] ([52,53] )[53,54] =>[54,56] {[56,57] return[57,63] }[63,64] )[64,65] ([65,66] )[66,67] ;[67,68] ([68,69] function[69,77] ([77,78] )[78,79] {[79,80] return[80,86] num[87,88] }[88,89] )[89,90] ([90,91] )[91,92] ;[92,93] name[93,94] =[94,95] ([95,96] ([96,97] )[97,98] =>[98,100] num[100,101] )[101,102] ([102,103] )[103,104] ;[104,105] ([105,106] ([106,107] )[107,108] =>[108,110] {[110,111] return[111,117] name[118,119] ([119,120] )[120,121] }[121,122] )[122,123] ([123,124] )[124,125] ;[125,126] name[126,127] =[127,128] function[128,136] ([136,137] )[137,138] {[138,139] name[139,140] ([140,141] )[141,142] ;[142,143] return[143,149] num[150,151] }[151,152] ([152,153] )[153,154] ;[154,155] ([155,156] function[156,164] ([164,165] )[165,166] {[166,167] string[167,179|168,178]="use strict" ;[179,180] return[180,186] num[187,188] }[188,189] )[189,190] ([190,191] )[191,192] ;[192,193] ([193,194] function[194,202] ([202,203] )[203,204] {[204,205] return[205,211] ;[211,212] name[212,213] ([213,214] )[214,215] }[215,216] )[216,217] ([217,218] )[218,219] end=219
```

## parses: tree

```
Program[0,219] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: CallExpression[0,11]
      callee: ArrowFunctionExpression[1,7] expression
        params: Identifier[1,2] name="x"
        body: BinaryExpression[4,7] operator="+"
          left: Identifier[4,5] name="x"
          right: Literal[6,7] value=1 raw="1"
      arguments: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[12,30]
    expression: CallExpression[12,29]
      callee: ArrowFunctionExpression[13,23] expression
        params[0]: Identifier[14,15] name="x"
        params[1]: Identifier[16,17] name="y"
        body: BinaryExpression[20,23] operator="+"
          left: Identifier[20,21] name="x"
          right: Identifier[22,23] name="y"
      arguments[0]: Literal[25,26] value=1 raw="1"
      arguments[1]: Literal[27,28] value=2 raw="2"
  body[2]: ExpressionStatement[30,51]
    expression: CallExpression[30,50]
      callee: ArrowFunctionExpression[31,46]
        params: Identifier[31,32] name="x"
        body: BlockStatement[34,46]
          body: ReturnStatement[35,45]
            argument: BinaryExpression[42,45] operator="+"
              left: Identifier[42,43] name="x"
              right: Literal[44,45] value=1 raw="1"
      arguments: Literal[48,49] value=1 raw="1"
  body[3]: ExpressionStatement[51,68]
    expression: CallExpression[51,67]
      callee: ArrowFunctionExpression[52,64]
        body: BlockStatement[56,64]
          body: ReturnStatement[57,63]
  body[4]: ExpressionStatement[68,93]
    expression: CallExpression[68,92]
      callee: FunctionExpression[69,89]
        body: BlockStatement[79,89]
          body: ReturnStatement[80,88]
            argument: Literal[87,88] value=1 raw="1"
  body[5]: ExpressionStatement[93,105]
    expression: AssignmentExpression[93,104] operator="="
      left: Identifier[93,94] name="x"
      right: CallExpression[95,104]
        callee: ArrowFunctionExpression[96,101] expression
          body: Literal[100,101] value=2 raw="2"
  body[6]: ExpressionStatement[105,126]
    expression: CallExpression[105,125]
      callee: ArrowFunctionExpression[106,122]
        body: BlockStatement[110,122]
          body: ReturnStatement[111,121]
            argument: CallExpression[118,121]
              callee: Identifier[118,119] name="g"
  body[7]: ExpressionStatement[126,155]
    expression: AssignmentExpression[126,154] operator="="
      left: Identifier[126,127] name="x"
      right: CallExpression[128,154]
        callee: FunctionExpression[128,152]
          body: BlockStatement[138,152]
            body[0]: ExpressionStatement[139,143]
              expression: CallExpression[139,142]
                callee: Identifier[139,140] name="f"
            body[1]: ReturnStatement[143,151]
              argument: Literal[150,151] value=1 raw="1"
  body[8]: ExpressionStatement[155,193]
    expression: CallExpression[155,192]
      callee: FunctionExpression[156,189]
        body: BlockStatement[166,189]
          body[0]: ExpressionStatement[167,180] directive="use strict"
            expression: Literal[167,179] value="use strict" raw="\"use strict\""
          body[1]: ReturnStatement[180,188]
            argument: Literal[187,188] value=1 raw="1"
  body[9]: ExpressionStatement[193,219]
    expression: CallExpression[193,219]
      callee: FunctionExpression[194,216]
        body: BlockStatement[204,216]
          body[0]: ReturnStatement[205,212]
          body[1]: ExpressionStatement[212,215]
            expression: CallExpression[212,215]
              callee: Identifier[212,213] name="g"
```

## prints {"mode":"beautify"}: code

```
((x) => x + 1)(1);
((x, y) => x + y)(1, 2);
((x) => x + 1)(1);
(() => {})();
(
  function () {
    return 1;
  }
)();
x = (() => 2)();
(() => g())();
x =
  function () {
    f();
    return 1;
  }();
(
  function () {
    "use strict";
    return 1;
  }
)();
(
  function () {
    return;
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(x=>x+1)(1);((x,y)=>x+y)(1,2);(x=>x+1)(1);(()=>{})();(function(){return 1})();x=(()=>2)();(()=>g())();x=function(){f();return 1}();(function(){"use strict";return 1})();(function(){return;g()})();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=2,g(),x=(f(),1);
```

## prints {"mode":"copy"}: code

```
(x=>x+1)(1);((x,y)=>x+y)(1,2);(x=>{return x+1})(1);(()=>{return})();(function(){return 1})();x=(()=>2)();(()=>{return g()})();x=function(){f();return 1}();(function(){"use strict";return 1})();(function(){return;g()})()
```
