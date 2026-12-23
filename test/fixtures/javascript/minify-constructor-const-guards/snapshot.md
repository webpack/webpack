## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] function[19,27] name[28,29] ([29,30] name[30,35] )[35,36] {[37,38] name[39,45] .[45,46] name[46,50] ([50,51] string[51,54|52,53]="C" +/-[55,56] name[57,62] )[62,63] ;[63,64] this[65,69] .[69,70] name[70,75] =[76,77] name[78,83] ;[83,84] }[85,86] function[87,95] name[96,97] ([97,98] name[98,103] )[103,104] {[105,106] name[107,113] .[113,114] name[114,118] ([118,119] string[119,122|120,121]="D" +/-[123,124] name[125,130] )[130,131] ;[131,132] this[133,137] .[137,138] name[138,143] =[144,145] name[146,151] ;[151,152] }[153,154] const[155,160] name[161,166] =[167,168] new[169,172] name[173,174] ([174,175] num[175,176] )[176,177] ;[177,178] const[179,184] name[185,191] =[192,193] new[194,197] name[198,199] ([199,200] num[200,201] )[201,202] ;[202,203] name[204,211] .[211,212] name[212,215] ([215,216] name[216,221] .[221,222] name[222,227] ,[227,228] name[229,235] .[235,236] name[236,241] )[241,242] ;[242,243] const[244,249] name[250,260] =[261,262] new[263,266] name[267,268] ([268,269] num[269,270] )[270,271] ;[271,272] const[273,278] name[279,290] =[291,292] new[293,296] name[297,298] ([298,299] num[299,300] )[300,301] ;[301,302] name[303,310] .[310,311] name[311,314] ([314,315] name[315,325] .[325,326] name[326,331] ,[331,332] name[333,344] .[344,345] name[345,350] )[350,351] ;[351,352] const[353,358] name[359,363] =[364,365] new[366,369] name[370,371] ([371,372] num[372,373] )[373,374] ;[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[388,392] .[392,393] name[393,398] )[398,399] ;[399,400] const[401,406] name[407,419] =[420,421] new[422,425] name[426,427] ([427,428] num[428,429] )[429,430] ;[430,431] const[432,437] {[438,439] name[440,445] :[445,446] name[447,459] }[460,461] =[462,463] new[464,467] name[468,469] ([469,470] num[470,471] )[471,472] ;[472,473] name[474,481] .[481,482] name[482,485] ([485,486] name[486,498] .[498,499] name[499,504] ,[504,505] name[506,518] )[518,519] ;[519,520] const[521,526] name[527,538] =[539,540] new[541,544] name[545,546] ([546,547] num[547,548] )[548,549] ;[549,550] const[551,556] name[557,569] =[570,571] new[572,575] name[576,577] ([577,578] num[578,579] )[579,580] ;[580,581] const[582,587] name[588,592] =[593,594] num[595,597] ;[597,598] name[599,606] .[606,607] name[607,610] ([610,611] name[611,615] )[615,616] ;[616,617] name[618,625] .[625,626] name[626,629] ([629,630] name[630,636] .[636,637] name[637,641] ([641,642] string[642,645|643,644]="|" )[645,646] )[646,647] ;[647,648] end=649
```

## parses: tree

```
Program[0,649] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: FunctionDeclaration[19,86]
    id: Identifier[28,29] name="C"
    params: Identifier[30,35] name="value"
    body: BlockStatement[37,86]
      body[0]: ExpressionStatement[39,64]
        expression: CallExpression[39,63]
          callee: MemberExpression[39,50]
            object: Identifier[39,45] name="events"
            property: Identifier[46,50] name="push"
          arguments: BinaryExpression[51,62] operator="+"
            left: Literal[51,54] value="C" raw="\"C\""
            right: Identifier[57,62] name="value"
      body[1]: ExpressionStatement[65,84]
        expression: AssignmentExpression[65,83] operator="="
          left: MemberExpression[65,75]
            object: ThisExpression[65,69]
            property: Identifier[70,75] name="value"
          right: Identifier[78,83] name="value"
  body[2]: FunctionDeclaration[87,154]
    id: Identifier[96,97] name="D"
    params: Identifier[98,103] name="value"
    body: BlockStatement[105,154]
      body[0]: ExpressionStatement[107,132]
        expression: CallExpression[107,131]
          callee: MemberExpression[107,118]
            object: Identifier[107,113] name="events"
            property: Identifier[114,118] name="push"
          arguments: BinaryExpression[119,130] operator="+"
            left: Literal[119,122] value="D" raw="\"D\""
            right: Identifier[125,130] name="value"
      body[1]: ExpressionStatement[133,152]
        expression: AssignmentExpression[133,151] operator="="
          left: MemberExpression[133,143]
            object: ThisExpression[133,137]
            property: Identifier[138,143] name="value"
          right: Identifier[146,151] name="value"
  body[3]: VariableDeclaration[155,178] kind="const"
    declarations: VariableDeclarator[161,177]
      id: Identifier[161,166] name="first"
      init: NewExpression[169,177]
        callee: Identifier[173,174] name="C"
        arguments: Literal[175,176] value=1 raw="1"
  body[4]: VariableDeclaration[179,203] kind="const"
    declarations: VariableDeclarator[185,202]
      id: Identifier[185,191] name="second"
      init: NewExpression[194,202]
        callee: Identifier[198,199] name="C"
        arguments: Literal[200,201] value=2 raw="2"
  body[5]: ExpressionStatement[204,243]
    expression: CallExpression[204,242]
      callee: MemberExpression[204,215]
        object: Identifier[204,211] name="console"
        property: Identifier[212,215] name="log"
      arguments[0]: MemberExpression[216,227]
        object: Identifier[216,221] name="first"
        property: Identifier[222,227] name="value"
      arguments[1]: MemberExpression[229,241]
        object: Identifier[229,235] name="second"
        property: Identifier[236,241] name="value"
  body[6]: VariableDeclaration[244,272] kind="const"
    declarations: VariableDeclarator[250,271]
      id: Identifier[250,260] name="mixedFirst"
      init: NewExpression[263,271]
        callee: Identifier[267,268] name="C"
        arguments: Literal[269,270] value=3 raw="3"
  body[7]: VariableDeclaration[273,302] kind="const"
    declarations: VariableDeclarator[279,301]
      id: Identifier[279,290] name="mixedSecond"
      init: NewExpression[293,301]
        callee: Identifier[297,298] name="D"
        arguments: Literal[299,300] value=4 raw="4"
  body[8]: ExpressionStatement[303,352]
    expression: CallExpression[303,351]
      callee: MemberExpression[303,314]
        object: Identifier[303,310] name="console"
        property: Identifier[311,314] name="log"
      arguments[0]: MemberExpression[315,331]
        object: Identifier[315,325] name="mixedFirst"
        property: Identifier[326,331] name="value"
      arguments[1]: MemberExpression[333,350]
        object: Identifier[333,344] name="mixedSecond"
        property: Identifier[345,350] name="value"
  body[9]: VariableDeclaration[353,375] kind="const"
    declarations: VariableDeclarator[359,374]
      id: Identifier[359,363] name="only"
      init: NewExpression[366,374]
        callee: Identifier[370,371] name="C"
        arguments: Literal[372,373] value=5 raw="5"
  body[10]: ExpressionStatement[376,400]
    expression: CallExpression[376,399]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments: MemberExpression[388,398]
        object: Identifier[388,392] name="only"
        property: Identifier[393,398] name="value"
  body[11]: VariableDeclaration[401,431] kind="const"
    declarations: VariableDeclarator[407,430]
      id: Identifier[407,419] name="patternFirst"
      init: NewExpression[422,430]
        callee: Identifier[426,427] name="C"
        arguments: Literal[428,429] value=6 raw="6"
  body[12]: VariableDeclaration[432,473] kind="const"
    declarations: VariableDeclarator[438,472]
      id: ObjectPattern[438,461]
        properties: Property[440,459] kind="init"
          key: Identifier[440,445] name="value"
          value: Identifier[447,459] name="patternValue"
      init: NewExpression[464,472]
        callee: Identifier[468,469] name="C"
        arguments: Literal[470,471] value=7 raw="7"
  body[13]: ExpressionStatement[474,520]
    expression: CallExpression[474,519]
      callee: MemberExpression[474,485]
        object: Identifier[474,481] name="console"
        property: Identifier[482,485] name="log"
      arguments[0]: MemberExpression[486,504]
        object: Identifier[486,498] name="patternFirst"
        property: Identifier[499,504] name="value"
      arguments[1]: Identifier[506,518] name="patternValue"
  body[14]: VariableDeclaration[521,550] kind="const"
    declarations: VariableDeclarator[527,549]
      id: Identifier[527,538] name="firstUnused"
      init: NewExpression[541,549]
        callee: Identifier[545,546] name="C"
        arguments: Literal[547,548] value=8 raw="8"
  body[15]: VariableDeclaration[551,581] kind="const"
    declarations: VariableDeclarator[557,580]
      id: Identifier[557,569] name="secondUnused"
      init: NewExpression[572,580]
        callee: Identifier[576,577] name="C"
        arguments: Literal[578,579] value=9 raw="9"
  body[16]: VariableDeclaration[582,598] kind="const"
    declarations: VariableDeclarator[588,597]
      id: Identifier[588,592] name="last"
      init: Literal[595,597] value=10 raw="10"
  body[17]: ExpressionStatement[599,617]
    expression: CallExpression[599,616]
      callee: MemberExpression[599,610]
        object: Identifier[599,606] name="console"
        property: Identifier[607,610] name="log"
      arguments: Identifier[611,615] name="last"
  body[18]: ExpressionStatement[618,648]
    expression: CallExpression[618,647]
      callee: MemberExpression[618,629]
        object: Identifier[618,625] name="console"
        property: Identifier[626,629] name="log"
      arguments: CallExpression[630,646]
        callee: MemberExpression[630,641]
          object: Identifier[630,636] name="events"
          property: Identifier[637,641] name="join"
        arguments: Literal[642,645] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
function C(value) {
  events.push("C" + value);
  this.value = value;
}
function D(value) {
  events.push("D" + value);
  this.value = value;
}
const first = new C(1);
const second = new C(2);
console.log(first.value, second.value);
const mixedFirst = new C(3);
const mixedSecond = new D(4);
console.log(mixedFirst.value, mixedSecond.value);
const only = new C(5);
console.log(only.value);
const patternFirst = new C(6);
const { value: patternValue } = new C(7);
console.log(patternFirst.value, patternValue);
const firstUnused = new C(8);
const secondUnused = new C(9);
const last = 10;
console.log(last);
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
const events=[];function C(value){events.push("C"+value);this.value=value}function D(value){events.push("D"+value);this.value=value}const first=new C(1);const second=new C(2);console.log(first.value,second.value);const mixedFirst=new C(3);const mixedSecond=new D(4);console.log(mixedFirst.value,mixedSecond.value);const only=new C(5);console.log(only.value);const patternFirst=new C(6);const{value:patternValue}=new C(7);console.log(patternFirst.value,patternValue);const firstUnused=new C(8);const secondUnused=new C(9);const last=10;console.log(last);console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
let events=[];function C(value){events.push(`C`+value),this.value=value}const first=new C(1),second=new C(2);console.log(first.value,second.value);let mixedFirst=new C(3),mixedSecond=new function(value){events.push(`D`+value),this.value=value}(4);console.log(mixedFirst.value,mixedSecond.value),console.log(new C(5).value);let patternFirst=new C(6),{value:patternValue}=new C(7);console.log(patternFirst.value,patternValue),new C(8),new C(9),console.log(10),console.log(events.join(`|`));
```

## prints {"mode":"minify","compress":{"join_vars":false,"toplevel":true},"mangle":false,"ecma":2020}: code

```
let events=[];function C(value){events.push(`C`+value),this.value=value}let first=new C(1);let second=new C(2);console.log(first.value,second.value);let mixedFirst=new C(3);let mixedSecond=new function(value){events.push(`D`+value),this.value=value}(4);console.log(mixedFirst.value,mixedSecond.value),console.log(new C(5).value);let patternFirst=new C(6);let{value:patternValue}=new C(7);console.log(patternFirst.value,patternValue),new C(8),new C(9),console.log(10),console.log(events.join(`|`));
```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2020}: code

```
const events=[];function C(value){events.push("C"+value);this.value=value}function D(value){events.push("D"+value);this.value=value}const first=new C(1);const second=new C(2);console.log(first.value,second.value);const mixedFirst=new C(3);const mixedSecond=new D(4);console.log(mixedFirst.value,mixedSecond.value);const only=new C(5);console.log(only.value);const patternFirst=new C(6);const{value:patternValue}=new C(7);console.log(patternFirst.value,patternValue);const firstUnused=new C(8);const secondUnused=new C(9);const last=10;console.log(last);console.log(events.join("|"));
```

## prints {"mode":"copy"}: code

```
const events = [];
function C(value) { events.push("C" + value); this.value = value; }
function D(value) { events.push("D" + value); this.value = value; }
const first = new C(1);
const second = new C(2);
console.log(first.value, second.value);
const mixedFirst = new C(3);
const mixedSecond = new D(4);
console.log(mixedFirst.value, mixedSecond.value);
const only = new C(5);
console.log(only.value);
const patternFirst = new C(6);
const { value: patternValue } = new C(7);
console.log(patternFirst.value, patternValue);
const firstUnused = new C(8);
const secondUnused = new C(9);
const last = 10;
console.log(last);
console.log(events.join("|"));

```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false,"ecma":2020}: code

```
let events=[];function C(value){events.push(`C`+value),this.value=value}const first=new C(1),second=new C(2);console.log(first.value,second.value);let mixedFirst=new C(3),mixedSecond=new function(value){events.push(`D`+value),this.value=value}(4);console.log(mixedFirst.value,mixedSecond.value),console.log(new C(5).value);let patternFirst=new C(6),{value:patternValue}=new C(7);console.log(patternFirst.value,patternValue),new C(8),new C(9),console.log(10),console.log(events.join(`|`));
```
