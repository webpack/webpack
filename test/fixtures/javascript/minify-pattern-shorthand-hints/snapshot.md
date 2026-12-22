## tokenizes: tokens

```
var[9,12] {[15,16] name[17,18] :[18,19] name[20,22] ,[22,23] ...[24,27] name[27,28] }[29,30] =[31,32] {[33,34] name[35,36] :[36,37] num[38,39] ,[39,40] name[41,42] :[42,43] num[44,45] ,[45,46] name[47,48] :[48,49] num[50,51] }[52,53] ;[53,54] name[55,62] .[62,63] name[63,66] ([66,67] name[67,69] ,[69,70] name[71,72] )[72,73] ;[73,74] name[83,86] {[89,90] name[91,92] :[92,93] name[94,96] ,[96,97] ...[98,101] name[101,102] }[103,104] =[105,106] {[107,108] name[109,110] :[110,111] num[112,113] ,[113,114] name[115,116] :[116,117] num[118,119] ,[119,120] name[121,122] :[122,123] num[124,125] }[126,127] ;[127,128] name[129,136] .[136,137] name[137,140] ([140,141] name[141,143] ,[143,144] name[145,146] )[146,147] ;[147,148] const[157,162] {[163,164] name[165,166] :[166,167] name[168,170] ,[170,171] ...[172,175] name[175,176] }[177,178] =[179,180] {[181,182] name[183,184] :[184,185] num[186,187] ,[187,188] name[189,190] :[190,191] num[192,193] ,[193,194] name[195,196] :[196,197] num[198,199] }[200,201] ;[201,202] name[203,210] .[210,211] name[211,214] ([214,215] name[215,217] ,[217,218] name[219,220] )[220,221] ;[221,222] name[232,235] name[236,237] ;[237,238] ([247,248] {[248,249] name[250,251] ,[251,252] ...[253,256] name[256,257] }[258,259] =[260,261] {[262,263] name[264,265] :[265,266] num[267,268] ,[268,269] name[270,271] :[271,272] num[273,274] ,[274,275] name[276,277] :[277,278] num[279,280] }[281,282] )[282,283] ;[283,284] name[285,292] .[292,293] name[293,296] ([296,297] name[297,298] )[298,299] ;[299,300] ([309,310] {[310,311] name[312,313] ,[313,314] ...[315,318] name[318,319] }[320,321] =[322,323] {[324,325] name[326,327] :[327,328] num[329,330] ,[330,331] name[332,333] :[333,334] num[335,336] ,[336,337] name[338,339] :[339,340] num[341,342] }[343,344] )[344,345] ;[345,346] name[347,354] .[354,355] name[355,358] ([358,359] name[359,360] )[360,361] ;[361,362] ([372,373] function[373,381] ([381,382] {[382,383] name[384,385] ,[385,386] ...[387,390] name[390,391] }[392,393] )[393,394] {[394,395] name[396,403] .[403,404] name[404,407] ([407,408] name[408,409] )[409,410] ;[410,411] }[412,413] )[413,414] ([414,415] {[415,416] name[417,418] :[418,419] num[420,421] ,[421,422] name[423,424] :[424,425] num[426,427] ,[427,428] name[429,430] :[430,431] num[432,433] }[434,435] )[435,436] ;[436,437] ([446,447] ([447,448] {[448,449] name[450,451] ,[451,452] ...[453,456] name[456,457] }[458,459] )[459,460] =>[461,463] {[468,469] name[470,477] .[477,478] name[478,481] ([481,482] name[482,483] )[483,484] ;[484,485] }[486,487] )[487,488] ([488,489] {[489,490] name[491,492] :[492,493] num[494,495] ,[495,496] name[497,498] :[498,499] num[500,501] ,[501,502] name[503,504] :[504,505] num[506,507] }[508,509] )[509,510] ;[510,511] const[521,526] name[527,528] =[529,530] {[531,532] name[533,534] :[534,535] num[536,537] ,[537,538] name[539,540] :[540,541] num[542,543] }[544,545] ;[545,546] name[547,554] .[554,555] name[555,558] ([558,559] {[559,560] ...[561,564] name[564,565] ,[565,566] name[567,568] :[568,569] num[570,571] ,[571,572] ...[573,576] {[576,577] }[577,578] ,[578,579] ...[580,583] name[583,584] ,[584,585] ...[586,589] {[589,590] name[590,591] :[591,592] num[593,594] }[594,595] }[596,597] )[597,598] ;[598,599] end=600
```

## parses: tree

```
Program[0,600] sourceType="module"
  body[0]: VariableDeclaration[9,54] kind="var"
    declarations: VariableDeclarator[15,53]
      id: ObjectPattern[15,30]
        properties[0]: Property[17,22] kind="init"
          key: Identifier[17,18] name="w"
          value: Identifier[20,22] name="w1"
        properties[1]: RestElement[24,28]
          argument: Identifier[27,28] name="V"
      init: ObjectExpression[33,53]
        properties[0]: Property[35,39] kind="init"
          key: Identifier[35,36] name="w"
          value: Literal[38,39] value=7 raw="7"
        properties[1]: Property[41,45] kind="init"
          key: Identifier[41,42] name="x"
          value: Literal[44,45] value=1 raw="1"
        properties[2]: Property[47,51] kind="init"
          key: Identifier[47,48] name="y"
          value: Literal[50,51] value=2 raw="2"
  body[1]: ExpressionStatement[55,74]
    expression: CallExpression[55,73]
      callee: MemberExpression[55,66]
        object: Identifier[55,62] name="console"
        property: Identifier[63,66] name="log"
      arguments[0]: Identifier[67,69] name="w1"
      arguments[1]: Identifier[71,72] name="V"
  body[2]: VariableDeclaration[83,128] kind="let"
    declarations: VariableDeclarator[89,127]
      id: ObjectPattern[89,104]
        properties[0]: Property[91,96] kind="init"
          key: Identifier[91,92] name="w"
          value: Identifier[94,96] name="w2"
        properties[1]: RestElement[98,102]
          argument: Identifier[101,102] name="L"
      init: ObjectExpression[107,127]
        properties[0]: Property[109,113] kind="init"
          key: Identifier[109,110] name="w"
          value: Literal[112,113] value=8 raw="8"
        properties[1]: Property[115,119] kind="init"
          key: Identifier[115,116] name="x"
          value: Literal[118,119] value=3 raw="3"
        properties[2]: Property[121,125] kind="init"
          key: Identifier[121,122] name="y"
          value: Literal[124,125] value=4 raw="4"
  body[3]: ExpressionStatement[129,148]
    expression: CallExpression[129,147]
      callee: MemberExpression[129,140]
        object: Identifier[129,136] name="console"
        property: Identifier[137,140] name="log"
      arguments[0]: Identifier[141,143] name="w2"
      arguments[1]: Identifier[145,146] name="L"
  body[4]: VariableDeclaration[157,202] kind="const"
    declarations: VariableDeclarator[163,201]
      id: ObjectPattern[163,178]
        properties[0]: Property[165,170] kind="init"
          key: Identifier[165,166] name="w"
          value: Identifier[168,170] name="w3"
        properties[1]: RestElement[172,176]
          argument: Identifier[175,176] name="C"
      init: ObjectExpression[181,201]
        properties[0]: Property[183,187] kind="init"
          key: Identifier[183,184] name="w"
          value: Literal[186,187] value=9 raw="9"
        properties[1]: Property[189,193] kind="init"
          key: Identifier[189,190] name="x"
          value: Literal[192,193] value=5 raw="5"
        properties[2]: Property[195,199] kind="init"
          key: Identifier[195,196] name="y"
          value: Literal[198,199] value=6 raw="6"
  body[5]: ExpressionStatement[203,222]
    expression: CallExpression[203,221]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments[0]: Identifier[215,217] name="w3"
      arguments[1]: Identifier[219,220] name="C"
  body[6]: VariableDeclaration[232,238] kind="let"
    declarations: VariableDeclarator[236,237]
      id: Identifier[236,237] name="b"
  body[7]: ExpressionStatement[247,284]
    expression: AssignmentExpression[248,282] operator="="
      left: ObjectPattern[248,259]
        properties[0]: Property[250,251] shorthand kind="init"
          key: Identifier[250,251] name="b"
          value: Identifier[250,251] name="b"
        properties[1]: RestElement[253,257]
          argument: Identifier[256,257] name="V"
      right: ObjectExpression[262,282]
        properties[0]: Property[264,268] kind="init"
          key: Identifier[264,265] name="a"
          value: Literal[267,268] value=1 raw="1"
        properties[1]: Property[270,274] kind="init"
          key: Identifier[270,271] name="b"
          value: Literal[273,274] value=2 raw="2"
        properties[2]: Property[276,280] kind="init"
          key: Identifier[276,277] name="c"
          value: Literal[279,280] value=3 raw="3"
  body[8]: ExpressionStatement[285,300]
    expression: CallExpression[285,299]
      callee: MemberExpression[285,296]
        object: Identifier[285,292] name="console"
        property: Identifier[293,296] name="log"
      arguments: Identifier[297,298] name="V"
  body[9]: ExpressionStatement[309,346]
    expression: AssignmentExpression[310,344] operator="="
      left: ObjectPattern[310,321]
        properties[0]: Property[312,313] shorthand kind="init"
          key: Identifier[312,313] name="b"
          value: Identifier[312,313] name="b"
        properties[1]: RestElement[315,319]
          argument: Identifier[318,319] name="L"
      right: ObjectExpression[324,344]
        properties[0]: Property[326,330] kind="init"
          key: Identifier[326,327] name="a"
          value: Literal[329,330] value=4 raw="4"
        properties[1]: Property[332,336] kind="init"
          key: Identifier[332,333] name="b"
          value: Literal[335,336] value=5 raw="5"
        properties[2]: Property[338,342] kind="init"
          key: Identifier[338,339] name="c"
          value: Literal[341,342] value=6 raw="6"
  body[10]: ExpressionStatement[347,362]
    expression: CallExpression[347,361]
      callee: MemberExpression[347,358]
        object: Identifier[347,354] name="console"
        property: Identifier[355,358] name="log"
      arguments: Identifier[359,360] name="L"
  body[11]: ExpressionStatement[372,437]
    expression: CallExpression[372,436]
      callee: FunctionExpression[373,413]
        params: ObjectPattern[382,393]
          properties[0]: Property[384,385] shorthand kind="init"
            key: Identifier[384,385] name="y"
            value: Identifier[384,385] name="y"
          properties[1]: RestElement[387,391]
            argument: Identifier[390,391] name="p"
        body: BlockStatement[394,413]
          body: ExpressionStatement[396,411]
            expression: CallExpression[396,410]
              callee: MemberExpression[396,407]
                object: Identifier[396,403] name="console"
                property: Identifier[404,407] name="log"
              arguments: Identifier[408,409] name="p"
      arguments: ObjectExpression[415,435]
        properties[0]: Property[417,421] kind="init"
          key: Identifier[417,418] name="x"
          value: Literal[420,421] value=1 raw="1"
        properties[1]: Property[423,427] kind="init"
          key: Identifier[423,424] name="y"
          value: Literal[426,427] value=2 raw="2"
        properties[2]: Property[429,433] kind="init"
          key: Identifier[429,430] name="z"
          value: Literal[432,433] value=3 raw="3"
  body[12]: ExpressionStatement[446,511]
    expression: CallExpression[446,510]
      callee: ArrowFunctionExpression[447,487]
        params: ObjectPattern[448,459]
          properties[0]: Property[450,451] shorthand kind="init"
            key: Identifier[450,451] name="y"
            value: Identifier[450,451] name="y"
          properties[1]: RestElement[453,457]
            argument: Identifier[456,457] name="p"
        body: BlockStatement[468,487]
          body: ExpressionStatement[470,485]
            expression: CallExpression[470,484]
              callee: MemberExpression[470,481]
                object: Identifier[470,477] name="console"
                property: Identifier[478,481] name="log"
              arguments: Identifier[482,483] name="p"
      arguments: ObjectExpression[489,509]
        properties[0]: Property[491,495] kind="init"
          key: Identifier[491,492] name="x"
          value: Literal[494,495] value=4 raw="4"
        properties[1]: Property[497,501] kind="init"
          key: Identifier[497,498] name="y"
          value: Literal[500,501] value=5 raw="5"
        properties[2]: Property[503,507] kind="init"
          key: Identifier[503,504] name="z"
          value: Literal[506,507] value=6 raw="6"
  body[13]: VariableDeclaration[521,546] kind="const"
    declarations: VariableDeclarator[527,545]
      id: Identifier[527,528] name="T"
      init: ObjectExpression[531,545]
        properties[0]: Property[533,537] kind="init"
          key: Identifier[533,534] name="a"
          value: Literal[536,537] value=1 raw="1"
        properties[1]: Property[539,543] kind="init"
          key: Identifier[539,540] name="b"
          value: Literal[542,543] value=2 raw="2"
  body[14]: ExpressionStatement[547,599]
    expression: CallExpression[547,598]
      callee: MemberExpression[547,558]
        object: Identifier[547,554] name="console"
        property: Identifier[555,558] name="log"
      arguments: ObjectExpression[559,597]
        properties[0]: SpreadElement[561,565]
          argument: Identifier[564,565] name="T"
        properties[1]: Property[567,571] kind="init"
          key: Identifier[567,568] name="w"
          value: Literal[570,571] value=0 raw="0"
        properties[2]: SpreadElement[573,578]
          argument: ObjectExpression[576,578]
        properties[3]: SpreadElement[580,584]
          argument: Identifier[583,584] name="L"
        properties[4]: SpreadElement[586,595]
          argument: ObjectExpression[589,595]
            properties: Property[590,594] kind="init"
              key: Identifier[590,591] name="K"
              value: Literal[593,594] value=9 raw="9"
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
var{w,...o}={w:7,x:1,y:2};console.log(w,o);let{w:l,...c}={w:8,x:3,y:4};console.log(l,c);const{w:n,...e}={w:9,x:5,y:6};console.log(n,e);let b;({b,...o}={a:1,b:2,c:3});console.log(o);({b,...c}={a:4,b:5,c:6});console.log(c);!function({y,...o}){console.log(o)}({x:1,y:2,z:3});(({y,...o})=>{console.log(o)})({x:4,y:5,z:6});const s={a:1,b:2};console.log({...s,w:0,...c,K:9});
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
