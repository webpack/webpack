## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] function[11,19] *[19,20] ([21,22] )[22,23] {[24,25] name[28,33] num[34,35] ;[35,36] }[37,38] ;[38,39] const[43,48] name[49,51] =[52,53] function[54,62] *[63,64] ([65,66] )[66,67] {[68,69] name[72,77] num[78,79] ;[79,80] }[81,82] ;[82,83] const[85,90] name[91,93] =[94,95] function[96,104] *[104,105] ([106,107] )[107,108] {[109,110] }[111,112] ;[112,113] ([117,118] function[118,126] *[126,127] ([128,129] )[129,130] {[131,132] name[135,140] num[141,142] ;[142,143] }[144,145] )[145,146] ;[146,147] ([151,152] function[152,160] *[161,162] ([163,164] )[164,165] {[166,167] name[170,175] num[176,177] ;[177,178] }[179,180] )[180,181] ;[181,182] ([184,185] function[185,193] *[193,194] ([195,196] )[196,197] {[198,199] }[200,201] )[201,202] ;[202,203] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="const"
    declarations: VariableDeclarator[6,38]
      id: Identifier[6,8] name="f1"
      init: FunctionExpression[11,38] generator
        body: BlockStatement[24,38]
          body: ExpressionStatement[28,36]
            expression: YieldExpression[28,35]
              argument: Literal[34,35] value=0 raw="0"
  body[1]: VariableDeclaration[43,83] kind="const"
    declarations: VariableDeclarator[49,82]
      id: Identifier[49,51] name="f2"
      init: FunctionExpression[54,82] generator
        body: BlockStatement[68,82]
          body: ExpressionStatement[72,80]
            expression: YieldExpression[72,79]
              argument: Literal[78,79] value=0 raw="0"
  body[2]: VariableDeclaration[85,113] kind="const"
    declarations: VariableDeclarator[91,112]
      id: Identifier[91,93] name="f3"
      init: FunctionExpression[96,112] generator
        body: BlockStatement[109,112]
  body[3]: ExpressionStatement[117,147]
    expression: FunctionExpression[118,145] generator
      body: BlockStatement[131,145]
        body: ExpressionStatement[135,143]
          expression: YieldExpression[135,142]
            argument: Literal[141,142] value=0 raw="0"
  body[4]: ExpressionStatement[151,182]
    expression: FunctionExpression[152,180] generator
      body: BlockStatement[166,180]
        body: ExpressionStatement[170,178]
          expression: YieldExpression[170,177]
            argument: Literal[176,177] value=0 raw="0"
  body[5]: ExpressionStatement[184,203]
    expression: FunctionExpression[185,201] generator
      body: BlockStatement[198,201]
```

## prints {"mode":"beautify"}: code

```
const f1 =
  function*() {
    yield 0;
  };
const f2 =
  function*() {
    yield 0;
  };
const f3 = function*() {};
(
  function*() {
    yield 0;
  }
);
(
  function*() {
    yield 0;
  }
);
(function*() {});
```

## prints {"mode":"minify"}: code

```
const f1=function*(){yield 0};const f2=function*(){yield 0};const f3=function*(){};(function*(){yield 0});(function*(){yield 0});(function*(){});
```

## prints {"mode":"copy"}: code

```
const f1 = function* () {
  yield 0;
};
  
const f2 = function * () {
  yield 0;
};

const f3 = function* () {
};
  
(function* () {
  yield 0;
});
  
(function * () {
  yield 0;
});

(function* () {
});
  
```
