## tokenizes: tokens

```
var[0,3] {[6,7] name[8,9] :[9,10] name[11,13] ,[13,14] ...[15,18] name[18,19] }[20,21] =[22,23] {[24,25] name[26,27] :[27,28] num[29,30] ,[30,31] name[32,33] :[33,34] num[35,36] ,[36,37] name[38,39] :[39,40] num[41,42] }[43,44] ;[44,45] name[46,53] .[53,54] name[54,57] ([57,58] name[58,60] ,[60,61] name[62,63] )[63,64] ;[64,65] name[74,77] {[80,81] name[82,83] :[83,84] name[85,87] ,[87,88] ...[89,92] name[92,93] }[94,95] =[96,97] {[98,99] name[100,101] :[101,102] num[103,104] ,[104,105] name[106,107] :[107,108] num[109,110] ,[110,111] name[112,113] :[113,114] num[115,116] }[117,118] ;[118,119] name[120,127] .[127,128] name[128,131] ([131,132] name[132,134] ,[134,135] name[136,137] )[137,138] ;[138,139] const[148,153] {[154,155] name[156,157] :[157,158] name[159,161] ,[161,162] ...[163,166] name[166,167] }[168,169] =[170,171] {[172,173] name[174,175] :[175,176] num[177,178] ,[178,179] name[180,181] :[181,182] num[183,184] ,[184,185] name[186,187] :[187,188] num[189,190] }[191,192] ;[192,193] name[194,201] .[201,202] name[202,205] ([205,206] name[206,208] ,[208,209] name[210,211] )[211,212] ;[212,213] name[223,226] name[227,228] ;[228,229] ([238,239] {[239,240] name[241,242] ,[242,243] ...[244,247] name[247,248] }[249,250] =[251,252] {[253,254] name[255,256] :[256,257] num[258,259] ,[259,260] name[261,262] :[262,263] num[264,265] ,[265,266] name[267,268] :[268,269] num[270,271] }[272,273] )[273,274] ;[274,275] name[276,283] .[283,284] name[284,287] ([287,288] name[288,289] )[289,290] ;[290,291] ([300,301] {[301,302] name[303,304] ,[304,305] ...[306,309] name[309,310] }[311,312] =[313,314] {[315,316] name[317,318] :[318,319] num[320,321] ,[321,322] name[323,324] :[324,325] num[326,327] ,[327,328] name[329,330] :[330,331] num[332,333] }[334,335] )[335,336] ;[336,337] name[338,345] .[345,346] name[346,349] ([349,350] name[350,351] )[351,352] ;[352,353] ([363,364] function[364,372] ([372,373] {[373,374] name[375,376] ,[376,377] ...[378,381] name[381,382] }[383,384] )[384,385] {[385,386] name[387,394] .[394,395] name[395,398] ([398,399] name[399,400] )[400,401] ;[401,402] }[403,404] )[404,405] ([405,406] {[406,407] name[408,409] :[409,410] num[411,412] ,[412,413] name[414,415] :[415,416] num[417,418] ,[418,419] name[420,421] :[421,422] num[423,424] }[425,426] )[426,427] ;[427,428] ([437,438] ([438,439] {[439,440] name[441,442] ,[442,443] ...[444,447] name[447,448] }[449,450] )[450,451] =>[452,454] {[459,460] name[461,468] .[468,469] name[469,472] ([472,473] name[473,474] )[474,475] ;[475,476] }[477,478] )[478,479] ([479,480] {[480,481] name[482,483] :[483,484] num[485,486] ,[486,487] name[488,489] :[489,490] num[491,492] ,[492,493] name[494,495] :[495,496] num[497,498] }[499,500] )[500,501] ;[501,502] const[512,517] name[518,519] =[520,521] {[522,523] name[524,525] :[525,526] num[527,528] ,[528,529] name[530,531] :[531,532] num[533,534] }[535,536] ;[536,537] name[538,545] .[545,546] name[546,549] ([549,550] {[550,551] ...[552,555] name[555,556] ,[556,557] name[558,559] :[559,560] num[561,562] ,[562,563] ...[564,567] {[567,568] }[568,569] ,[569,570] ...[571,574] name[574,575] ,[575,576] ...[577,580] {[580,581] name[581,582] :[582,583] num[584,585] }[585,586] }[587,588] )[588,589] ;[589,590] end=591
```

## parses: tree

```
Program[0,591] sourceType="module"
  body[0]: VariableDeclaration[0,45] kind="var"
    declarations: VariableDeclarator[6,44]
      id: ObjectPattern[6,21]
        properties[0]: Property[8,13] kind="init"
          key: Identifier[8,9] name="w"
          value: Identifier[11,13] name="w1"
        properties[1]: RestElement[15,19]
          argument: Identifier[18,19] name="V"
      init: ObjectExpression[24,44]
        properties[0]: Property[26,30] kind="init"
          key: Identifier[26,27] name="w"
          value: Literal[29,30] value=7 raw="7"
        properties[1]: Property[32,36] kind="init"
          key: Identifier[32,33] name="x"
          value: Literal[35,36] value=1 raw="1"
        properties[2]: Property[38,42] kind="init"
          key: Identifier[38,39] name="y"
          value: Literal[41,42] value=2 raw="2"
  body[1]: ExpressionStatement[46,65]
    expression: CallExpression[46,64]
      callee: MemberExpression[46,57]
        object: Identifier[46,53] name="console"
        property: Identifier[54,57] name="log"
      arguments[0]: Identifier[58,60] name="w1"
      arguments[1]: Identifier[62,63] name="V"
  body[2]: VariableDeclaration[74,119] kind="let"
    declarations: VariableDeclarator[80,118]
      id: ObjectPattern[80,95]
        properties[0]: Property[82,87] kind="init"
          key: Identifier[82,83] name="w"
          value: Identifier[85,87] name="w2"
        properties[1]: RestElement[89,93]
          argument: Identifier[92,93] name="L"
      init: ObjectExpression[98,118]
        properties[0]: Property[100,104] kind="init"
          key: Identifier[100,101] name="w"
          value: Literal[103,104] value=8 raw="8"
        properties[1]: Property[106,110] kind="init"
          key: Identifier[106,107] name="x"
          value: Literal[109,110] value=3 raw="3"
        properties[2]: Property[112,116] kind="init"
          key: Identifier[112,113] name="y"
          value: Literal[115,116] value=4 raw="4"
  body[3]: ExpressionStatement[120,139]
    expression: CallExpression[120,138]
      callee: MemberExpression[120,131]
        object: Identifier[120,127] name="console"
        property: Identifier[128,131] name="log"
      arguments[0]: Identifier[132,134] name="w2"
      arguments[1]: Identifier[136,137] name="L"
  body[4]: VariableDeclaration[148,193] kind="const"
    declarations: VariableDeclarator[154,192]
      id: ObjectPattern[154,169]
        properties[0]: Property[156,161] kind="init"
          key: Identifier[156,157] name="w"
          value: Identifier[159,161] name="w3"
        properties[1]: RestElement[163,167]
          argument: Identifier[166,167] name="C"
      init: ObjectExpression[172,192]
        properties[0]: Property[174,178] kind="init"
          key: Identifier[174,175] name="w"
          value: Literal[177,178] value=9 raw="9"
        properties[1]: Property[180,184] kind="init"
          key: Identifier[180,181] name="x"
          value: Literal[183,184] value=5 raw="5"
        properties[2]: Property[186,190] kind="init"
          key: Identifier[186,187] name="y"
          value: Literal[189,190] value=6 raw="6"
  body[5]: ExpressionStatement[194,213]
    expression: CallExpression[194,212]
      callee: MemberExpression[194,205]
        object: Identifier[194,201] name="console"
        property: Identifier[202,205] name="log"
      arguments[0]: Identifier[206,208] name="w3"
      arguments[1]: Identifier[210,211] name="C"
  body[6]: VariableDeclaration[223,229] kind="let"
    declarations: VariableDeclarator[227,228]
      id: Identifier[227,228] name="b"
  body[7]: ExpressionStatement[238,275]
    expression: AssignmentExpression[239,273] operator="="
      left: ObjectPattern[239,250]
        properties[0]: Property[241,242] shorthand kind="init"
          key: Identifier[241,242] name="b"
          value: Identifier[241,242] name="b"
        properties[1]: RestElement[244,248]
          argument: Identifier[247,248] name="V"
      right: ObjectExpression[253,273]
        properties[0]: Property[255,259] kind="init"
          key: Identifier[255,256] name="a"
          value: Literal[258,259] value=1 raw="1"
        properties[1]: Property[261,265] kind="init"
          key: Identifier[261,262] name="b"
          value: Literal[264,265] value=2 raw="2"
        properties[2]: Property[267,271] kind="init"
          key: Identifier[267,268] name="c"
          value: Literal[270,271] value=3 raw="3"
  body[8]: ExpressionStatement[276,291]
    expression: CallExpression[276,290]
      callee: MemberExpression[276,287]
        object: Identifier[276,283] name="console"
        property: Identifier[284,287] name="log"
      arguments: Identifier[288,289] name="V"
  body[9]: ExpressionStatement[300,337]
    expression: AssignmentExpression[301,335] operator="="
      left: ObjectPattern[301,312]
        properties[0]: Property[303,304] shorthand kind="init"
          key: Identifier[303,304] name="b"
          value: Identifier[303,304] name="b"
        properties[1]: RestElement[306,310]
          argument: Identifier[309,310] name="L"
      right: ObjectExpression[315,335]
        properties[0]: Property[317,321] kind="init"
          key: Identifier[317,318] name="a"
          value: Literal[320,321] value=4 raw="4"
        properties[1]: Property[323,327] kind="init"
          key: Identifier[323,324] name="b"
          value: Literal[326,327] value=5 raw="5"
        properties[2]: Property[329,333] kind="init"
          key: Identifier[329,330] name="c"
          value: Literal[332,333] value=6 raw="6"
  body[10]: ExpressionStatement[338,353]
    expression: CallExpression[338,352]
      callee: MemberExpression[338,349]
        object: Identifier[338,345] name="console"
        property: Identifier[346,349] name="log"
      arguments: Identifier[350,351] name="L"
  body[11]: ExpressionStatement[363,428]
    expression: CallExpression[363,427]
      callee: FunctionExpression[364,404]
        params: ObjectPattern[373,384]
          properties[0]: Property[375,376] shorthand kind="init"
            key: Identifier[375,376] name="y"
            value: Identifier[375,376] name="y"
          properties[1]: RestElement[378,382]
            argument: Identifier[381,382] name="p"
        body: BlockStatement[385,404]
          body: ExpressionStatement[387,402]
            expression: CallExpression[387,401]
              callee: MemberExpression[387,398]
                object: Identifier[387,394] name="console"
                property: Identifier[395,398] name="log"
              arguments: Identifier[399,400] name="p"
      arguments: ObjectExpression[406,426]
        properties[0]: Property[408,412] kind="init"
          key: Identifier[408,409] name="x"
          value: Literal[411,412] value=1 raw="1"
        properties[1]: Property[414,418] kind="init"
          key: Identifier[414,415] name="y"
          value: Literal[417,418] value=2 raw="2"
        properties[2]: Property[420,424] kind="init"
          key: Identifier[420,421] name="z"
          value: Literal[423,424] value=3 raw="3"
  body[12]: ExpressionStatement[437,502]
    expression: CallExpression[437,501]
      callee: ArrowFunctionExpression[438,478]
        params: ObjectPattern[439,450]
          properties[0]: Property[441,442] shorthand kind="init"
            key: Identifier[441,442] name="y"
            value: Identifier[441,442] name="y"
          properties[1]: RestElement[444,448]
            argument: Identifier[447,448] name="p"
        body: BlockStatement[459,478]
          body: ExpressionStatement[461,476]
            expression: CallExpression[461,475]
              callee: MemberExpression[461,472]
                object: Identifier[461,468] name="console"
                property: Identifier[469,472] name="log"
              arguments: Identifier[473,474] name="p"
      arguments: ObjectExpression[480,500]
        properties[0]: Property[482,486] kind="init"
          key: Identifier[482,483] name="x"
          value: Literal[485,486] value=4 raw="4"
        properties[1]: Property[488,492] kind="init"
          key: Identifier[488,489] name="y"
          value: Literal[491,492] value=5 raw="5"
        properties[2]: Property[494,498] kind="init"
          key: Identifier[494,495] name="z"
          value: Literal[497,498] value=6 raw="6"
  body[13]: VariableDeclaration[512,537] kind="const"
    declarations: VariableDeclarator[518,536]
      id: Identifier[518,519] name="T"
      init: ObjectExpression[522,536]
        properties[0]: Property[524,528] kind="init"
          key: Identifier[524,525] name="a"
          value: Literal[527,528] value=1 raw="1"
        properties[1]: Property[530,534] kind="init"
          key: Identifier[530,531] name="b"
          value: Literal[533,534] value=2 raw="2"
  body[14]: ExpressionStatement[538,590]
    expression: CallExpression[538,589]
      callee: MemberExpression[538,549]
        object: Identifier[538,545] name="console"
        property: Identifier[546,549] name="log"
      arguments: ObjectExpression[550,588]
        properties[0]: SpreadElement[552,556]
          argument: Identifier[555,556] name="T"
        properties[1]: Property[558,562] kind="init"
          key: Identifier[558,559] name="w"
          value: Literal[561,562] value=0 raw="0"
        properties[2]: SpreadElement[564,569]
          argument: ObjectExpression[567,569]
        properties[3]: SpreadElement[571,575]
          argument: Identifier[574,575] name="L"
        properties[4]: SpreadElement[577,586]
          argument: ObjectExpression[580,586]
            properties: Property[581,585] kind="init"
              key: Identifier[581,582] name="K"
              value: Literal[584,585] value=9 raw="9"
```

## prints {"mode":"beautify"}: code

```
var { w: w1, ...V } = { w: 7, x: 1, y: 2 };
console.log(w1, V);
let { w: w2, ...L } = { w: 8, x: 3, y: 4 };
console.log(w2, L);
const { w: w3, ...C } = { w: 9, x: 5, y: 6 };
console.log(w3, C);

let b;
({ b, ...V } = { a: 1, b: 2, c: 3 });
console.log(V);
({ b, ...L } = { a: 4, b: 5, c: 6 });
console.log(L);

(
  function ({ y, ...p }) {
    console.log(p);
  }
)({ x: 1, y: 2, z: 3 });
(
  ({ y, ...p }) => {
    console.log(p);
  }
)({ x: 4, y: 5, z: 6 });

const T = { a: 1, b: 2 };
console.log({ ...T, w: 0, ...{}, ...L, ...{ K: 9 } });
```

## prints {"mode":"minify"}: code

```
var{w:w1,...V}={w:7,x:1,y:2};console.log(w1,V);let{w:w2,...L}={w:8,x:3,y:4};console.log(w2,L);const{w:w3,...C}={w:9,x:5,y:6};console.log(w3,C);let b;({b,...V}={a:1,b:2,c:3});console.log(V);({b,...L}={a:4,b:5,c:6});console.log(L);(function({y,...p}){console.log(p)})({x:1,y:2,z:3});(({y,...p})=>{console.log(p)})({x:4,y:5,z:6});const T={a:1,b:2};console.log({...T,w:0,...{},...L,...{K:9}});
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":{"toplevel":true}}: code

```
var{w:o,...l}={w:7,x:1,y:2};console.log(o,l);let{w:c,...w}={w:8,x:3,y:4};console.log(c,w);const{w:n,...e}={w:9,x:5,y:6};console.log(n,e);let s;({b:s,...l}={a:1,b:2,c:3});console.log(l);({b:s,...w}={a:4,b:5,c:6});console.log(w);!function({y:o,...l}){console.log(l)}({x:1,y:2,z:3});(({y:o,...l})=>{console.log(l)})({x:4,y:5,z:6});const g={a:1,b:2};console.log({...g,w:0,...w,K:9});
```

## prints {"mode":"copy"}: code

```
var   { w: w1, ...V } = { w: 7, x: 1, y: 2 }; console.log(w1, V);
        let   { w: w2, ...L } = { w: 8, x: 3, y: 4 }; console.log(w2, L);
        const { w: w3, ...C } = { w: 9, x: 5, y: 6 }; console.log(w3, C);

        let b;
        ({ b, ...V } = { a: 1, b: 2, c: 3 }); console.log(V);
        ({ b, ...L } = { a: 4, b: 5, c: 6 }); console.log(L);

        (function({ y, ...p }){ console.log(p); })({ x: 1, y: 2, z: 3 });
        (({ y, ...p }) =>     { console.log(p); })({ x: 4, y: 5, z: 6 });

        const T = { a: 1, b: 2 }; console.log({ ...T, w: 0, ...{}, ...L, ...{K: 9} });

```
