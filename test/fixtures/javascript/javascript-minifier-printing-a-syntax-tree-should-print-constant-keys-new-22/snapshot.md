## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] try[12,15] {[15,16] throw[16,21] num[22,23] }[23,24] finally[24,31] {[31,32] return[32,38] num[39,40] }[40,41] }[41,42] )[42,43] ([43,44] )[44,45] ;[45,46] name[46,47] =[47,48] ([48,49] function[49,57] ([57,58] )[58,59] {[59,60] try[60,63] {[63,64] name[64,65] ([65,66] )[66,67] }[67,68] finally[68,75] {[75,76] return[76,82] num[83,84] }[84,85] }[85,86] )[86,87] ([87,88] )[88,89] ;[89,90] ([90,91] function[91,99] ([99,100] )[100,101] {[101,102] if[102,104] ([104,105] name[105,106] ([106,107] )[107,108] )[108,109] return[109,115] num[116,117] ;[117,118] for[118,121] ([121,122] ;[122,123] ;[123,124] )[124,125] name[125,126] ([126,127] )[127,128] }[128,129] )[129,130] ([130,131] )[131,132] ;[132,133] ([133,134] name[134,139] function[140,148] ([148,149] )[149,150] {[150,151] name[151,152] ([152,153] )[153,154] ;[154,155] return[155,161] num[162,163] }[163,164] )[164,165] ([165,166] )[166,167] ;[167,168] ([168,169] function[169,177] ([177,178] )[178,179] {[179,180] name[180,181] ([181,182] )[182,183] ;[183,184] return[184,190] name[191,192] ([192,193] )[193,194] }[194,195] )[195,196] ([196,197] )[197,198] ;[198,199] name[199,200] ([200,201] )[201,202] ,[202,203] ([203,204] ([204,205] )[205,206] =>[206,208] {[208,209] name[209,210] ([210,211] )[211,212] ;[212,213] return[213,219] num[220,221] }[221,222] )[222,223] ([223,224] )[224,225] ,[225,226] name[226,227] ([227,228] )[228,229] ;[229,230] ([230,231] function[231,239] *[239,240] ([240,241] )[241,242] {[242,243] return[243,249] num[250,251] }[251,252] )[252,253] ([253,254] )[254,255] .[255,256] name[256,260] ([260,261] )[261,262] end=262
```

## parses: tree

```
Program[0,262] sourceType="module"
  body[0]: ExpressionStatement[0,46]
    expression: CallExpression[0,45]
      callee: FunctionExpression[1,42]
        body: BlockStatement[11,42]
          body: TryStatement[12,41]
            block: BlockStatement[15,24]
              body: ThrowStatement[16,23]
                argument: Literal[22,23] value=1 raw="1"
            finalizer: BlockStatement[31,41]
              body: ReturnStatement[32,40]
                argument: Literal[39,40] value=2 raw="2"
  body[1]: ExpressionStatement[46,90]
    expression: AssignmentExpression[46,89] operator="="
      left: Identifier[46,47] name="x"
      right: CallExpression[48,89]
        callee: FunctionExpression[49,86]
          body: BlockStatement[59,86]
            body: TryStatement[60,85]
              block: BlockStatement[63,68]
                body: ExpressionStatement[64,67]
                  expression: CallExpression[64,67]
                    callee: Identifier[64,65] name="g"
              finalizer: BlockStatement[75,85]
                body: ReturnStatement[76,84]
                  argument: Literal[83,84] value=2 raw="2"
  body[2]: ExpressionStatement[90,133]
    expression: CallExpression[90,132]
      callee: FunctionExpression[91,129]
        body: BlockStatement[101,129]
          body[0]: IfStatement[102,118]
            test: CallExpression[105,108]
              callee: Identifier[105,106] name="g"
            consequent: ReturnStatement[109,118]
              argument: Literal[116,117] value=1 raw="1"
          body[1]: ForStatement[118,128]
            body: ExpressionStatement[125,128]
              expression: CallExpression[125,128]
                callee: Identifier[125,126] name="h"
  body[3]: ExpressionStatement[133,168]
    expression: CallExpression[133,167]
      callee: FunctionExpression[134,164] async
        body: BlockStatement[150,164]
          body[0]: ExpressionStatement[151,155]
            expression: CallExpression[151,154]
              callee: Identifier[151,152] name="g"
          body[1]: ReturnStatement[155,163]
            argument: Literal[162,163] value=1 raw="1"
  body[4]: ExpressionStatement[168,199]
    expression: CallExpression[168,198]
      callee: FunctionExpression[169,195]
        body: BlockStatement[179,195]
          body[0]: ExpressionStatement[180,184]
            expression: CallExpression[180,183]
              callee: Identifier[180,181] name="g"
          body[1]: ReturnStatement[184,194]
            argument: CallExpression[191,194]
              callee: Identifier[191,192] name="h"
  body[5]: ExpressionStatement[199,230]
    expression: SequenceExpression[199,229]
      expressions[0]: CallExpression[199,202]
        callee: Identifier[199,200] name="a"
      expressions[1]: CallExpression[203,225]
        callee: ArrowFunctionExpression[204,222]
          body: BlockStatement[208,222]
            body[0]: ExpressionStatement[209,213]
              expression: CallExpression[209,212]
                callee: Identifier[209,210] name="g"
            body[1]: ReturnStatement[213,221]
              argument: Literal[220,221] value=2 raw="2"
      expressions[2]: CallExpression[226,229]
        callee: Identifier[226,227] name="b"
  body[6]: ExpressionStatement[230,262]
    expression: CallExpression[230,262]
      callee: MemberExpression[230,260]
        object: CallExpression[230,255]
          callee: FunctionExpression[231,252] generator
            body: BlockStatement[242,252]
              body: ReturnStatement[243,251]
                argument: Literal[250,251] value=1 raw="1"
        property: Identifier[256,260] name="next"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    try {
      throw 1;
    } finally {
      return 2;
    }
  }
)();
x =
  function () {
    try {
      g();
    } finally {
      return 2;
    }
  }();
(
  function () {
    if (g()) return 1;
    for (;;) h();
  }
)();
(
  async function () {
    g();
    return 1;
  }
)();
(
  function () {
    g();
    return h();
  }
)();
a(),
(
  () => {
    g();
    return 2;
  }
)(),
b();
(
  function* () {
    return 1;
  }
)()
  .next();
```

## prints {"mode":"minify"}: code

```
(function(){try{throw 1}finally{return 2}})();x=function(){try{g()}finally{return 2}}();(function(){if(g())return 1;for(;;)h()})();(async function(){g();return 1})();(function(){g();return h()})();a(),(()=>{g();return 2})(),b();(function*(){return 1})().next();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
!function(){try{throw 1}finally{return}}(),x=function(){try{g()}finally{return 2}}(),function(){if(g())return;for(;;)h()}(),async function(){return g(),1}(),g(),h(),a(),g(),b(),function*(){return 1}().next();
```

## prints {"mode":"copy"}: code

```
(function(){try{throw 1}finally{return 2}})();x=(function(){try{g()}finally{return 2}})();(function(){if(g())return 1;for(;;)h()})();(async function(){g();return 1})();(function(){g();return h()})();a(),(()=>{g();return 2})(),b();(function*(){return 1})().next()
```
