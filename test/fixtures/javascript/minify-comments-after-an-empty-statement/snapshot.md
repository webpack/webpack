## tokenizes: tokens

```
{[0,1] ;[1,2] comment[2,48|4,46|2,4]/* }[48,49] name[50,53] ([53,54] num[54,55] )[55,56] ;[56,57] {[58,59] ;[59,60] ;[60,61] comment[61,79|63,77|61,63]/* }[79,80] name[81,84] ([84,85] num[85,86] )[86,87] ;[87,88] {[89,90] comment[90,106|92,104|90,92]/* ;[106,107] comment[107,126|109,124|107,109]/* }[126,127] name[128,131] ([131,132] num[132,133] )[133,134] ;[134,135] {[136,137] name[138,141] ([141,142] num[142,143] )[143,144] ;[144,145] ;[145,146] comment[146,165|148,163|146,148]/* }[165,166] name[167,170] ([170,171] num[171,172] )[172,173] ;[173,174] {[175,176] {[176,177] ;[177,178] comment[178,191|180,189|178,180]/* }[191,192] }[192,193] name[194,197] ([197,198] num[198,199] )[199,200] ;[200,201] function[202,210] name[211,215] ([215,216] )[216,217] {[218,219] ;[219,220] comment[220,244|222,242|220,222]/* }[244,245] name[246,250] ([250,251] )[251,252] ;[252,253] if[254,256] ([257,258] name[258,261] )[261,262] {[263,264] ;[264,265] comment[265,277|267,275|265,267]/* }[277,278] for[279,282] ([283,284] name[284,287] name[288,289] =[290,291] num[292,293] ;[293,294] name[295,296] </>/<=/>=[297,298] num[299,300] ;[300,301] name[302,303] ++/--[303,305] )[305,306] {[307,308] ;[308,309] comment[309,322|311,320|309,311]/* }[322,323] try[324,327] {[328,329] ;[329,330] comment[330,342|332,340|330,332]/* }[342,343] finally[344,351] {[352,353] name[354,357] ([357,358] num[358,359] )[359,360] ;[360,361] }[362,363] {[364,365] ;[365,366] comment[366,403|368,401|366,368]/* }[403,404] comment[404,418|406,416|404,406]/* name[419,422] ([422,423] num[423,424] )[424,425] ;[425,426] {[427,428] ;[428,429] comment[429,444|431,442|429,431]/* }[444,445] name[446,449] ([449,450] num[450,451] )[451,452] ;[452,453] {[454,455] ;[455,456] comment[456,473|458,471|456,458]/* }[473,474] comment[474,489|476,487|474,476]/* end=490
```

## parses: tree

```
Program[0,490] sourceType="module"
  body[0]: BlockStatement[0,49]
    body: EmptyStatement[1,2]
  body[1]: ExpressionStatement[50,57]
    expression: CallExpression[50,56]
      callee: Identifier[50,53] name="say"
      arguments: Literal[54,55] value=1 raw="1"
  body[2]: BlockStatement[58,80]
    body[0]: EmptyStatement[59,60]
    body[1]: EmptyStatement[60,61]
  body[3]: ExpressionStatement[81,88]
    expression: CallExpression[81,87]
      callee: Identifier[81,84] name="say"
      arguments: Literal[85,86] value=2 raw="2"
  body[4]: BlockStatement[89,127]
    body: EmptyStatement[106,107]
  body[5]: ExpressionStatement[128,135]
    expression: CallExpression[128,134]
      callee: Identifier[128,131] name="say"
      arguments: Literal[132,133] value=3 raw="3"
  body[6]: BlockStatement[136,166]
    body[0]: ExpressionStatement[138,145]
      expression: CallExpression[138,144]
        callee: Identifier[138,141] name="say"
        arguments: Literal[142,143] value=4 raw="4"
    body[1]: EmptyStatement[145,146]
  body[7]: ExpressionStatement[167,174]
    expression: CallExpression[167,173]
      callee: Identifier[167,170] name="say"
      arguments: Literal[171,172] value=5 raw="5"
  body[8]: BlockStatement[175,193]
    body: BlockStatement[176,192]
      body: EmptyStatement[177,178]
  body[9]: ExpressionStatement[194,201]
    expression: CallExpression[194,200]
      callee: Identifier[194,197] name="say"
      arguments: Literal[198,199] value=6 raw="6"
  body[10]: FunctionDeclaration[202,245]
    id: Identifier[211,215] name="body"
    body: BlockStatement[218,245]
      body: EmptyStatement[219,220]
  body[11]: ExpressionStatement[246,253]
    expression: CallExpression[246,252]
      callee: Identifier[246,250] name="body"
  body[12]: IfStatement[254,278]
    test: Identifier[258,261] name="say"
    consequent: BlockStatement[263,278]
      body: EmptyStatement[264,265]
  body[13]: ForStatement[279,323]
    init: VariableDeclaration[284,293] kind="let"
      declarations: VariableDeclarator[288,293]
        id: Identifier[288,289] name="i"
        init: Literal[292,293] value=0 raw="0"
    test: BinaryExpression[295,300] operator="<"
      left: Identifier[295,296] name="i"
      right: Literal[299,300] value=1 raw="1"
    update: UpdateExpression[302,305] operator="++"
      argument: Identifier[302,303] name="i"
    body: BlockStatement[307,323]
      body: EmptyStatement[308,309]
  body[14]: TryStatement[324,363]
    block: BlockStatement[328,343]
      body: EmptyStatement[329,330]
    finalizer: BlockStatement[352,363]
      body: ExpressionStatement[354,361]
        expression: CallExpression[354,360]
          callee: Identifier[354,357] name="say"
          arguments: Literal[358,359] value=7 raw="7"
  body[15]: BlockStatement[364,404]
    body: EmptyStatement[365,366]
  body[16]: ExpressionStatement[419,426]
    expression: CallExpression[419,425]
      callee: Identifier[419,422] name="say"
      arguments: Literal[423,424] value=8 raw="8"
  body[17]: BlockStatement[427,445]
    body: EmptyStatement[428,429]
  body[18]: ExpressionStatement[446,453]
    expression: CallExpression[446,452]
      callee: Identifier[446,449] name="say"
      arguments: Literal[450,451] value=9 raw="9"
  body[19]: BlockStatement[454,474]
    body: EmptyStatement[455,456]
```

## prints {"mode":"beautify"}: code

```
{}
say(1);
{}
say(2);
{}
say(3);
{
  say(4);
}
say(5);
{
  {}
}
say(6);
function body() {}
body();
if (say) {}
for (let i = 0; i < 1; i++) {}
try {} finally {
  say(7);
}
{}
say(8);
{}
say(9);
{}
```

## prints {"mode":"minify"}: code

```
{}say(1);{}say(2);{}say(3);{say(4)}say(5);{{}}say(6);function body(){}body();if(say){}for(let i=0;i<1;i++){}try{}finally{say(7)}{}say(8);{}say(9);{}
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":false}: code

```
{/*! a block opening with an empty statement */}say(1);{/*! two of them */}say(2);{/*! before it */ /*! and after it */}say(3);{say(4);/*! after a call */}say(5);{{/*! nested */}}say(6);function body(){/*! a function's body */}body();if(say){/*! an if */}for(let i=0;i<1;i++){/*! a loop */}try{/*! a try */}finally{say(7)}{/*! dropped with its block, before */}/*! another */say(8);{}say(9);{/*! at the end */}/*! after it */
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
/*! a block opening with an empty statement */say(1);/*! two of them */say(2);/*! before it */ /*! and after it */say(3);say(4);/*! after a call */say(5);{/*! nested */}say(6);function body(){/*! a function's body */}body();if(say){/*! an if */}for(let i=0;i<1;i++){/*! a loop */}try{/*! a try */}finally{say(7)}{/*! dropped with its block, before */}/*! another */say(8);say(9);{/*! at the end */}/*! after it */
```

## prints {"mode":"minify","sourceType":"script","compress":{"passes":2,"ecma":2020},"ecma":2020,"mangle":{"toplevel":true},"toplevel":true}: code

```
/*! a block opening with an empty statement */say(1);/*! two of them */say(2);/*! before it */ /*! and after it */say(3);say(4);/*! after a call */say(5);{/*! nested */}say(6);function y(){/*! a function's body */}y();if(say){/*! an if */}for(let y=0;y<1;y++){/*! a loop */}try{/*! a try */}finally{say(7)}{/*! dropped with its block, before */}/*! another */say(8);say(9);{/*! at the end */}/*! after it */
```

## prints {"mode":"copy"}: code

```
{;/*! a block opening with an empty statement */}
say(1);
{;;/*! two of them */}
say(2);
{/*! before it */;/*! and after it */}
say(3);
{ say(4);;/*! after a call */}
say(5);
{{;/*! nested */}}
say(6);
function body() {;/*! a function's body */}
body();
if (say) {;/*! an if */}
for (let i = 0; i < 1; i++) {;/*! a loop */}
try {;/*! a try */} finally { say(7); }
{;/*! dropped with its block, before */}/*! another */
say(8);
{;/* not legal */}
say(9);
{;/*! at the end */}/*! after it */

```
