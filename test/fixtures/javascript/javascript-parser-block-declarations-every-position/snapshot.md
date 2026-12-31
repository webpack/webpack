## tokenizes: tokens

```
const[1,6] name[7,10] =[11,12] num[13,14] ;[14,15] name[16,19] name[20,27] =[28,29] num[30,31] ;[31,32] ([33,34] {[34,35] name[36,39] :[39,40] name[41,48] }[49,50] =[51,52] {[53,54] name[55,58] :[58,59] num[60,61] }[62,63] )[63,64] ;[64,65] name[66,71] name[72,81] =[82,83] {[84,85] [[86,87] name[87,93] .[93,94] name[94,101] ][101,102] ([102,103] )[103,104] {[105,106] }[106,107] }[108,109] ;[109,110] class[111,116] name[117,125] {[126,127] }[127,128] export[129,135] const[136,141] name[142,150] =[151,152] num[153,154] ;[154,155] export[156,162] default[163,170] class[171,176] name[177,189] {[190,191] }[191,192] {[193,194] const[195,200] name[201,208] =[209,210] num[211,212] ;[212,213] class[214,219] name[220,227] {[228,229] }[229,230] }[231,232] if[233,235] ([236,237] name[237,240] )[240,241] {[242,243] name[244,247] name[248,252] =[253,254] num[255,256] ;[256,257] }[258,259] else[260,264] {[265,266] const[267,272] name[273,279] =[280,281] num[282,283] ;[283,284] }[285,286] for[287,290] ([291,292] const[292,297] name[298,303] name[304,306] [[307,308] name[308,311] ][311,312] )[312,313] {[314,315] name[316,319] name[320,331] =[332,333] num[334,335] ;[335,336] }[337,338] for[339,342] ([343,344] name[344,347] name[348,353] =[354,355] num[356,357] ;[357,358] name[359,364] </>/<=/>=[365,366] num[367,368] ;[368,369] name[370,375] ++/--[375,377] )[377,378] {[379,380] const[381,386] name[387,396] =[397,398] num[399,400] ;[400,401] }[402,403] for[404,407] ([408,409] const[409,414] name[415,418] in[419,421] {[422,423] }[423,424] )[424,425] {[426,427] name[428,431] name[432,443] =[444,445] num[446,447] ;[447,448] }[449,450] while[451,456] ([457,458] name[458,461] )[461,462] {[463,464] const[465,470] name[471,478] =[479,480] num[481,483] ;[483,484] }[485,486] do[487,489] {[490,491] name[492,495] name[496,505] =[506,507] num[508,510] ;[510,511] }[512,513] while[514,519] ([520,521] name[521,524] )[524,525] ;[525,526] name[527,532] :[532,533] {[534,535] const[536,541] name[542,551] =[552,553] num[554,556] ;[556,557] }[558,559] try[560,563] {[564,565] const[566,571] name[572,577] =[578,579] num[580,582] ;[582,583] }[584,585] catch[586,591] ([592,593] name[593,598] )[598,599] {[600,601] name[602,605] name[606,613] =[614,615] num[616,618] ;[618,619] }[620,621] finally[622,629] {[630,631] const[632,637] name[638,647] =[648,649] num[650,652] ;[652,653] }[654,655] switch[656,662] ([663,664] name[664,667] )[667,668] {[669,670] case[671,675] num[676,677] :[677,678] {[679,680] const[681,686] name[687,698] =[699,700] num[701,703] ;[703,704] }[705,706] case[707,711] num[712,713] :[713,714] name[715,718] name[719,725] =[726,727] num[728,730] ;[730,731] break[732,737] ;[737,738] default[739,746] :[746,747] const[748,753] name[754,763] =[764,765] num[766,768] ;[768,769] }[770,771] function[772,780] name[781,783] ([783,784] )[784,785] {[786,787] const[788,793] name[794,804] =[805,806] num[807,809] ;[809,810] }[811,812] class[813,818] name[819,829] {[830,831] name[832,838] {[839,840] const[841,846] name[847,860] =[861,862] num[863,865] ;[865,866] }[867,868] }[869,870] end=871
```

## parses: tree

```
Program[0,871] sourceType="module"
  body[0]: VariableDeclaration[1,15] kind="const"
    declarations: VariableDeclarator[7,14]
      id: Identifier[7,10] name="top"
      init: Literal[13,14] value=1 raw="1"
  body[1]: VariableDeclaration[16,32] kind="let"
    declarations: VariableDeclarator[20,31]
      id: Identifier[20,27] name="alsoTop"
      init: Literal[30,31] value=2 raw="2"
  body[2]: ExpressionStatement[33,65]
    expression: AssignmentExpression[34,63] operator="="
      left: ObjectPattern[34,50]
        properties: Property[36,48] kind="init"
          key: Identifier[36,39] name="top"
          value: Identifier[41,48] name="alsoTop"
      right: ObjectExpression[53,63]
        properties: Property[55,61] kind="init"
          key: Identifier[55,58] name="top"
          value: Literal[60,61] value=1 raw="1"
  body[3]: VariableDeclaration[66,110] kind="using"
    declarations: VariableDeclarator[72,109]
      id: Identifier[72,81] name="alsoUsing"
      init: ObjectExpression[84,109]
        properties: Property[86,107] computed method kind="init"
          key: MemberExpression[87,101]
            object: Identifier[87,93] name="Symbol"
            property: Identifier[94,101] name="dispose"
          value: FunctionExpression[102,107]
            body: BlockStatement[105,107]
  body[4]: ClassDeclaration[111,128]
    id: Identifier[117,125] name="TopClass"
    body: ClassBody[126,128]
  body[5]: ExportNamedDeclaration[129,155]
    declaration: VariableDeclaration[136,155] kind="const"
      declarations: VariableDeclarator[142,154]
        id: Identifier[142,150] name="exported"
        init: Literal[153,154] value=3 raw="3"
  body[6]: ExportDefaultDeclaration[156,192]
    declaration: ClassDeclaration[171,192]
      id: Identifier[177,189] name="DefaultClass"
      body: ClassBody[190,192]
  body[7]: BlockStatement[193,232]
    body[0]: VariableDeclaration[195,213] kind="const"
      declarations: VariableDeclarator[201,212]
        id: Identifier[201,208] name="inBlock"
        init: Literal[211,212] value=4 raw="4"
    body[1]: ClassDeclaration[214,230]
      id: Identifier[220,227] name="InBlock"
      body: ClassBody[228,230]
  body[8]: IfStatement[233,286]
    test: Identifier[237,240] name="top"
    consequent: BlockStatement[242,259]
      body: VariableDeclaration[244,257] kind="let"
        declarations: VariableDeclarator[248,256]
          id: Identifier[248,252] name="inIf"
          init: Literal[255,256] value=5 raw="5"
    alternate: BlockStatement[265,286]
      body: VariableDeclaration[267,284] kind="const"
        declarations: VariableDeclarator[273,283]
          id: Identifier[273,279] name="inElse"
          init: Literal[282,283] value=6 raw="6"
  body[9]: ForOfStatement[287,338]
    left: VariableDeclaration[292,303] kind="const"
      declarations: VariableDeclarator[298,303]
        id: Identifier[298,303] name="inFor"
    right: ArrayExpression[307,312]
      elements: Identifier[308,311] name="top"
    body: BlockStatement[314,338]
      body: VariableDeclaration[316,336] kind="let"
        declarations: VariableDeclarator[320,335]
          id: Identifier[320,331] name="inForOfBody"
          init: Literal[334,335] value=7 raw="7"
  body[10]: ForStatement[339,403]
    init: VariableDeclaration[344,357] kind="let"
      declarations: VariableDeclarator[348,357]
        id: Identifier[348,353] name="index"
        init: Literal[356,357] value=0 raw="0"
    test: BinaryExpression[359,368] operator="<"
      left: Identifier[359,364] name="index"
      right: Literal[367,368] value=1 raw="1"
    update: UpdateExpression[370,377] operator="++"
      argument: Identifier[370,375] name="index"
    body: BlockStatement[379,403]
      body: VariableDeclaration[381,401] kind="const"
        declarations: VariableDeclarator[387,400]
          id: Identifier[387,396] name="inForBody"
          init: Literal[399,400] value=8 raw="8"
  body[11]: ForInStatement[404,450]
    left: VariableDeclaration[409,418] kind="const"
      declarations: VariableDeclarator[415,418]
        id: Identifier[415,418] name="key"
    right: ObjectExpression[422,424]
    body: BlockStatement[426,450]
      body: VariableDeclaration[428,448] kind="let"
        declarations: VariableDeclarator[432,447]
          id: Identifier[432,443] name="inForInBody"
          init: Literal[446,447] value=9 raw="9"
  body[12]: WhileStatement[451,486]
    test: Identifier[458,461] name="top"
    body: BlockStatement[463,486]
      body: VariableDeclaration[465,484] kind="const"
        declarations: VariableDeclarator[471,483]
          id: Identifier[471,478] name="inWhile"
          init: Literal[481,483] value=10 raw="10"
  body[13]: DoWhileStatement[487,526]
    body: BlockStatement[490,513]
      body: VariableDeclaration[492,511] kind="let"
        declarations: VariableDeclarator[496,510]
          id: Identifier[496,505] name="inDoWhile"
          init: Literal[508,510] value=11 raw="11"
    test: Identifier[521,524] name="top"
  body[14]: LabeledStatement[527,559]
    label: Identifier[527,532] name="label"
    body: BlockStatement[534,559]
      body: VariableDeclaration[536,557] kind="const"
        declarations: VariableDeclarator[542,556]
          id: Identifier[542,551] name="inLabeled"
          init: Literal[554,556] value=12 raw="12"
  body[15]: TryStatement[560,655]
    block: BlockStatement[564,585]
      body: VariableDeclaration[566,583] kind="const"
        declarations: VariableDeclarator[572,582]
          id: Identifier[572,577] name="inTry"
          init: Literal[580,582] value=13 raw="13"
    handler: CatchClause[586,621]
      param: Identifier[593,598] name="error"
      body: BlockStatement[600,621]
        body: VariableDeclaration[602,619] kind="let"
          declarations: VariableDeclarator[606,618]
            id: Identifier[606,613] name="inCatch"
            init: Literal[616,618] value=14 raw="14"
    finalizer: BlockStatement[630,655]
      body: VariableDeclaration[632,653] kind="const"
        declarations: VariableDeclarator[638,652]
          id: Identifier[638,647] name="inFinally"
          init: Literal[650,652] value=15 raw="15"
  body[16]: SwitchStatement[656,771]
    discriminant: Identifier[664,667] name="top"
    cases[0]: SwitchCase[671,706]
      test: Literal[676,677] value=1 raw="1"
      consequent: BlockStatement[679,706]
        body: VariableDeclaration[681,704] kind="const"
          declarations: VariableDeclarator[687,703]
            id: Identifier[687,698] name="inCaseBlock"
            init: Literal[701,703] value=16 raw="16"
    cases[1]: SwitchCase[707,738]
      test: Literal[712,713] value=2 raw="2"
      consequent[0]: VariableDeclaration[715,731] kind="let"
        declarations: VariableDeclarator[719,730]
          id: Identifier[719,725] name="inCase"
          init: Literal[728,730] value=17 raw="17"
      consequent[1]: BreakStatement[732,738]
    cases[2]: SwitchCase[739,769]
      consequent: VariableDeclaration[748,769] kind="const"
        declarations: VariableDeclarator[754,768]
          id: Identifier[754,763] name="inDefault"
          init: Literal[766,768] value=18 raw="18"
  body[17]: FunctionDeclaration[772,812]
    id: Identifier[781,783] name="fn"
    body: BlockStatement[786,812]
      body: VariableDeclaration[788,810] kind="const"
        declarations: VariableDeclarator[794,809]
          id: Identifier[794,804] name="inFunction"
          init: Literal[807,809] value=19 raw="19"
  body[18]: ClassDeclaration[813,870]
    id: Identifier[819,829] name="WithStatic"
    body: ClassBody[830,870]
      body: StaticBlock[832,868]
        body: VariableDeclaration[841,866] kind="const"
          declarations: VariableDeclarator[847,865]
            id: Identifier[847,860] name="inStaticBlock"
            init: Literal[863,865] value=20 raw="20"
```

## prints {"mode":"beautify"}: code

```
const top = 1;
let alsoTop = 2;
({ top: alsoTop } = { top: 1 });
using alsoUsing = { [Symbol.dispose]() {} };
class TopClass {}
export const exported = 3;
export default class DefaultClass {}
{
  const inBlock = 4;
  class InBlock {}
}
if (top) {
  let inIf = 5;
} else {
  const inElse = 6;
}
for (const inFor of [top]) {
  let inForOfBody = 7;
}
for (let index = 0; index < 1; index++) {
  const inForBody = 8;
}
for (const key in {}) {
  let inForInBody = 9;
}
while (top) {
  const inWhile = 10;
}
do {
  let inDoWhile = 11;
} while (top);
label: {
  const inLabeled = 12;
}
try {
  const inTry = 13;
} catch (error) {
  let inCatch = 14;
} finally {
  const inFinally = 15;
}
switch (top) {
  case 1: {
    const inCaseBlock = 16;
  }
  case 2:
    let inCase = 17;
    break;
  default:
    const inDefault = 18;
}
function fn() {
  const inFunction = 19;
}
class WithStatic {
  static {
    const inStaticBlock = 20;
  }
}
```

## prints {"mode":"minify"}: code

```
const top=1;let alsoTop=2;({top:alsoTop}={top:1});using alsoUsing={[Symbol.dispose](){}};class TopClass{}export const exported=3;export default class DefaultClass{}{const inBlock=4;class InBlock{}}if(top){let inIf=5}else{const inElse=6}for(const inFor of[top]){let inForOfBody=7}for(let index=0;index<1;index++){const inForBody=8}for(const key in{}){let inForInBody=9}while(top){const inWhile=10}do{let inDoWhile=11}while(top);label:{const inLabeled=12}try{const inTry=13}catch(error){let inCatch=14}finally{const inFinally=15}switch(top){case 1:{const inCaseBlock=16}case 2:let inCase=17;break;default:const inDefault=18}function fn(){const inFunction=19}class WithStatic{static{const inStaticBlock=20}}
```

## prints {"mode":"copy"}: code

```

const top = 1;
let alsoTop = 2;
({ top: alsoTop } = { top: 1 });
using alsoUsing = { [Symbol.dispose]() {} };
class TopClass {}
export const exported = 3;
export default class DefaultClass {}
{ const inBlock = 4; class InBlock {} }
if (top) { let inIf = 5; } else { const inElse = 6; }
for (const inFor of [top]) { let inForOfBody = 7; }
for (let index = 0; index < 1; index++) { const inForBody = 8; }
for (const key in {}) { let inForInBody = 9; }
while (top) { const inWhile = 10; }
do { let inDoWhile = 11; } while (top);
label: { const inLabeled = 12; }
try { const inTry = 13; } catch (error) { let inCatch = 14; } finally { const inFinally = 15; }
switch (top) { case 1: { const inCaseBlock = 16; } case 2: let inCase = 17; break; default: const inDefault = 18; }
function fn() { const inFunction = 19; }
class WithStatic { static { const inStaticBlock = 20; } }

```
