## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] const[22,27] name[28,29] =[30,31] string[32,54|33,53]="01234567890123456789" ;[54,55] return[56,62] name[63,64] +/-[64,65] name[65,66] +/-[66,67] name[67,68] +/-[68,69] name[69,70] +/-[70,71] name[71,72] ;[72,73] }[74,75] name[76,83] .[83,84] name[84,87] ([87,88] name[88,96] ([96,97] )[97,98] )[98,99] ;[99,100] function[101,109] name[110,115] ([115,116] name[116,121] )[121,122] {[123,124] const[125,130] name[131,132] =[133,134] string[135,147|136,146]="0123456789" ;[147,148] return[149,155] name[156,157] +/-[157,158] name[158,159] +/-[159,160] name[160,165] +/-[165,166] name[166,167] ;[167,168] }[169,170] name[171,178] .[178,179] name[179,182] ([182,183] name[183,188] ([188,189] {[189,190] name[190,198] ([198,199] )[199,200] {[200,201] name[202,209] .[209,210] name[210,213] ([213,214] string[214,223|215,222]="convert" )[223,224] ;[224,225] return[225,231] string[232,235|233,234]="X" ;[235,236] }[236,237] }[237,238] )[238,239] )[239,240] ;[240,241] function[242,250] name[251,258] ([258,259] )[259,260] {[261,262] name[263,266] name[267,268] =[269,270] string[271,283|272,282]="0123456789" ;[283,284] name[285,286] =[287,288] string[289,298|290,297]="changed" ;[298,299] return[300,306] name[307,308] +/-[308,309] name[309,310] +/-[310,311] name[311,312] ;[312,313] }[314,315] name[316,323] .[323,324] name[324,327] ([327,328] name[328,335] ([335,336] )[336,337] )[337,338] ;[338,339] function[340,348] name[349,357] ([357,358] )[358,359] {[360,361] const[362,367] name[368,369] =[370,371] string[372,384|373,383]="0123456789" ;[384,385] return[386,392] [[393,394] ([394,395] )[395,396] =>[396,398] name[398,399] ,[399,400] name[400,401] +/-[401,402] name[402,403] +/-[403,404] name[404,405] ][405,406] ;[406,407] }[408,409] const[410,415] name[416,420] =[420,421] name[421,429] ([429,430] )[430,431] ;[431,432] name[432,439] .[439,440] name[440,443] ([443,444] name[444,448] [[448,449] num[449,450] ][450,451] ([451,452] )[452,453] ,[453,454] name[454,458] [[458,459] num[459,460] ][460,461] )[461,462] ;[462,463] function[464,472] name[473,478] ([478,479] )[479,480] {[481,482] const[483,488] name[489,490] =[491,492] string[493,505|494,504]="0123456789" ;[505,506] name[507,514] .[514,515] name[515,518] ([518,519] name[519,520] )[520,521] ;[521,522] return[523,529] name[530,531] +/-[531,532] name[532,533] +/-[533,534] name[534,535] ;[535,536] }[537,538] name[539,546] .[546,547] name[547,550] ([550,551] name[551,556] ([556,557] )[557,558] )[558,559] ;[559,560] function[561,569] name[570,579] ([579,580] )[580,581] {[582,583] const[584,589] name[590,591] =[592,593] string[594,606|595,605]="0123456789" ;[606,607] name[608,612] ([612,613] string[613,629|614,628]="console.log(s)" )[629,630] ;[630,631] return[632,638] name[639,640] +/-[640,641] name[641,642] +/-[642,643] name[643,644] ;[644,645] }[646,647] name[648,655] .[655,656] name[656,659] ([659,660] name[660,669] ([669,670] )[670,671] )[671,672] ;[672,673] end=674
```

## parses: tree

```
Program[0,674] sourceType="module"
  body[0]: FunctionDeclaration[0,75]
    id: Identifier[9,17] name="repeated"
    body: BlockStatement[20,75]
      body[0]: VariableDeclaration[22,55] kind="const"
        declarations: VariableDeclarator[28,54]
          id: Identifier[28,29] name="s"
          init: Literal[32,54] value="01234567890123456789" raw="\"01234567890123456789\""
      body[1]: ReturnStatement[56,73]
        argument: BinaryExpression[63,72] operator="+"
          left: BinaryExpression[63,70] operator="+"
            left: BinaryExpression[63,68] operator="+"
              left: BinaryExpression[63,66] operator="+"
                left: Identifier[63,64] name="s"
                right: Identifier[65,66] name="s"
              right: Identifier[67,68] name="s"
            right: Identifier[69,70] name="s"
          right: Identifier[71,72] name="s"
  body[1]: ExpressionStatement[76,100]
    expression: CallExpression[76,99]
      callee: MemberExpression[76,87]
        object: Identifier[76,83] name="console"
        property: Identifier[84,87] name="log"
      arguments: CallExpression[88,98]
        callee: Identifier[88,96] name="repeated"
  body[2]: FunctionDeclaration[101,170]
    id: Identifier[110,115] name="mixed"
    params: Identifier[116,121] name="value"
    body: BlockStatement[123,170]
      body[0]: VariableDeclaration[125,148] kind="const"
        declarations: VariableDeclarator[131,147]
          id: Identifier[131,132] name="s"
          init: Literal[135,147] value="0123456789" raw="\"0123456789\""
      body[1]: ReturnStatement[149,168]
        argument: BinaryExpression[156,167] operator="+"
          left: BinaryExpression[156,165] operator="+"
            left: BinaryExpression[156,159] operator="+"
              left: Identifier[156,157] name="s"
              right: Identifier[158,159] name="s"
            right: Identifier[160,165] name="value"
          right: Identifier[166,167] name="s"
  body[3]: ExpressionStatement[171,241]
    expression: CallExpression[171,240]
      callee: MemberExpression[171,182]
        object: Identifier[171,178] name="console"
        property: Identifier[179,182] name="log"
      arguments: CallExpression[183,239]
        callee: Identifier[183,188] name="mixed"
        arguments: ObjectExpression[189,238]
          properties: Property[190,237] method kind="init"
            key: Identifier[190,198] name="toString"
            value: FunctionExpression[198,237]
              body: BlockStatement[200,237]
                body[0]: ExpressionStatement[202,225]
                  expression: CallExpression[202,224]
                    callee: MemberExpression[202,213]
                      object: Identifier[202,209] name="console"
                      property: Identifier[210,213] name="log"
                    arguments: Literal[214,223] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[225,236]
                  argument: Literal[232,235] value="X" raw="\"X\""
  body[4]: FunctionDeclaration[242,315]
    id: Identifier[251,258] name="changed"
    body: BlockStatement[261,315]
      body[0]: VariableDeclaration[263,284] kind="let"
        declarations: VariableDeclarator[267,283]
          id: Identifier[267,268] name="s"
          init: Literal[271,283] value="0123456789" raw="\"0123456789\""
      body[1]: ExpressionStatement[285,299]
        expression: AssignmentExpression[285,298] operator="="
          left: Identifier[285,286] name="s"
          right: Literal[289,298] value="changed" raw="\"changed\""
      body[2]: ReturnStatement[300,313]
        argument: BinaryExpression[307,312] operator="+"
          left: BinaryExpression[307,310] operator="+"
            left: Identifier[307,308] name="s"
            right: Identifier[309,310] name="s"
          right: Identifier[311,312] name="s"
  body[5]: ExpressionStatement[316,339]
    expression: CallExpression[316,338]
      callee: MemberExpression[316,327]
        object: Identifier[316,323] name="console"
        property: Identifier[324,327] name="log"
      arguments: CallExpression[328,337]
        callee: Identifier[328,335] name="changed"
  body[6]: FunctionDeclaration[340,409]
    id: Identifier[349,357] name="captured"
    body: BlockStatement[360,409]
      body[0]: VariableDeclaration[362,385] kind="const"
        declarations: VariableDeclarator[368,384]
          id: Identifier[368,369] name="s"
          init: Literal[372,384] value="0123456789" raw="\"0123456789\""
      body[1]: ReturnStatement[386,407]
        argument: ArrayExpression[393,406]
          elements[0]: ArrowFunctionExpression[394,399] expression
            body: Identifier[398,399] name="s"
          elements[1]: BinaryExpression[400,405] operator="+"
            left: BinaryExpression[400,403] operator="+"
              left: Identifier[400,401] name="s"
              right: Identifier[402,403] name="s"
            right: Identifier[404,405] name="s"
  body[7]: VariableDeclaration[410,432] kind="const"
    declarations: VariableDeclarator[416,431]
      id: Identifier[416,420] name="pair"
      init: CallExpression[421,431]
        callee: Identifier[421,429] name="captured"
  body[8]: ExpressionStatement[432,463]
    expression: CallExpression[432,462]
      callee: MemberExpression[432,443]
        object: Identifier[432,439] name="console"
        property: Identifier[440,443] name="log"
      arguments[0]: CallExpression[444,453]
        callee: MemberExpression[444,451] computed
          object: Identifier[444,448] name="pair"
          property: Literal[449,450] value=0 raw="0"
      arguments[1]: MemberExpression[454,461] computed
        object: Identifier[454,458] name="pair"
        property: Literal[459,460] value=1 raw="1"
  body[9]: FunctionDeclaration[464,538]
    id: Identifier[473,478] name="extra"
    body: BlockStatement[481,538]
      body[0]: VariableDeclaration[483,506] kind="const"
        declarations: VariableDeclarator[489,505]
          id: Identifier[489,490] name="s"
          init: Literal[493,505] value="0123456789" raw="\"0123456789\""
      body[1]: ExpressionStatement[507,522]
        expression: CallExpression[507,521]
          callee: MemberExpression[507,518]
            object: Identifier[507,514] name="console"
            property: Identifier[515,518] name="log"
          arguments: Identifier[519,520] name="s"
      body[2]: ReturnStatement[523,536]
        argument: BinaryExpression[530,535] operator="+"
          left: BinaryExpression[530,533] operator="+"
            left: Identifier[530,531] name="s"
            right: Identifier[532,533] name="s"
          right: Identifier[534,535] name="s"
  body[10]: ExpressionStatement[539,560]
    expression: CallExpression[539,559]
      callee: MemberExpression[539,550]
        object: Identifier[539,546] name="console"
        property: Identifier[547,550] name="log"
      arguments: CallExpression[551,558]
        callee: Identifier[551,556] name="extra"
  body[11]: FunctionDeclaration[561,647]
    id: Identifier[570,579] name="evaluated"
    body: BlockStatement[582,647]
      body[0]: VariableDeclaration[584,607] kind="const"
        declarations: VariableDeclarator[590,606]
          id: Identifier[590,591] name="s"
          init: Literal[594,606] value="0123456789" raw="\"0123456789\""
      body[1]: ExpressionStatement[608,631]
        expression: CallExpression[608,630]
          callee: Identifier[608,612] name="eval"
          arguments: Literal[613,629] value="console.log(s)" raw="\"console.log(s)\""
      body[2]: ReturnStatement[632,645]
        argument: BinaryExpression[639,644] operator="+"
          left: BinaryExpression[639,642] operator="+"
            left: Identifier[639,640] name="s"
            right: Identifier[641,642] name="s"
          right: Identifier[643,644] name="s"
  body[12]: ExpressionStatement[648,673]
    expression: CallExpression[648,672]
      callee: MemberExpression[648,659]
        object: Identifier[648,655] name="console"
        property: Identifier[656,659] name="log"
      arguments: CallExpression[660,671]
        callee: Identifier[660,669] name="evaluated"
```

## prints {"mode":"beautify"}: code

```
function repeated() {
  const s = "01234567890123456789";
  return s + s + s + s + s;
}
console.log(repeated());
function mixed(value) {
  const s = "0123456789";
  return s + s + value + s;
}
console.log(
  mixed({
    toString() {
      console.log("convert");
      return "X";
    },
  })
);
function changed() {
  let s = "0123456789";
  s = "changed";
  return s + s + s;
}
console.log(changed());
function captured() {
  const s = "0123456789";
  return [() => s, s + s + s];
}
const pair = captured();
console.log(pair[0](), pair[1]);
function extra() {
  const s = "0123456789";
  console.log(s);
  return s + s + s;
}
console.log(extra());
function evaluated() {
  const s = "0123456789";
  eval("console.log(s)");
  return s + s + s;
}
console.log(evaluated());
```

## prints {"mode":"minify"}: code

```
function repeated(){const s="01234567890123456789";return s+s+s+s+s}console.log(repeated());function mixed(value){const s="0123456789";return s+s+value+s}console.log(mixed({toString(){console.log("convert");return"X"}}));function changed(){let s="0123456789";s="changed";return s+s+s}console.log(changed());function captured(){const s="0123456789";return[()=>s,s+s+s]}const pair=captured();console.log(pair[0](),pair[1]);function extra(){const s="0123456789";console.log(s);return s+s+s}console.log(extra());function evaluated(){const s="0123456789";eval("console.log(s)");return s+s+s}console.log(evaluated());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function repeated(){return"0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789"}console.log(repeated());function mixed(s){let o="0123456789";return o+o+s+o}console.log(mixed({toString:()=>(console.log("convert"),"X")}));function changed(){let s="changed";return s+s+s}console.log(changed());function captured(){let s="0123456789";return[()=>s,s+s+s]}const pair=captured();console.log(pair[0](),pair[1]);function extra(){let s="0123456789";return console.log(s),s+s+s}console.log(extra());function evaluated(){const s="0123456789";return eval("console.log(s)"),s+s+s}console.log(evaluated());
```

## prints {"mode":"copy"}: code

```
function repeated() { const s = "01234567890123456789"; return s+s+s+s+s; }
console.log(repeated());
function mixed(value) { const s = "0123456789"; return s+s+value+s; }
console.log(mixed({toString(){ console.log("convert");return "X";}}));
function changed() { let s = "0123456789"; s = "changed"; return s+s+s; }
console.log(changed());
function captured() { const s = "0123456789"; return [()=>s,s+s+s]; }
const pair=captured();console.log(pair[0](),pair[1]);
function extra() { const s = "0123456789"; console.log(s); return s+s+s; }
console.log(extra());
function evaluated() { const s = "0123456789"; eval("console.log(s)"); return s+s+s; }
console.log(evaluated());

```
