## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,18] )[18,19] {[20,21] name[23,26] ([26,27] )[27,28] ;[28,29] }[30,31] name[32,37] ([37,38] {[38,39] name[40,44] :[44,45] ([46,47] )[47,48] =>[49,51] name[52,59] .[59,60] name[60,63] ([63,64] string[64,71|65,70]="arrow" )[71,72] }[73,74] .[74,75] name[75,79] )[79,80] ;[80,81] name[82,87] ([87,88] {[88,89] name[90,94] :[94,95] function[96,104] ([105,106] )[106,107] {[108,109] name[110,117] .[117,118] name[118,121] ([121,122] typeof[122,128] this[129,133] )[133,134] ;[134,135] }[136,137] }[138,139] .[139,140] name[140,144] )[144,145] ;[145,146] name[147,152] ([152,153] {[153,154] name[155,159] :[159,160] function[161,169] name[170,175] ([175,176] )[176,177] {[178,179] name[180,187] .[187,188] name[188,191] ([191,192] string[192,199|193,198]="named" )[199,200] ;[200,201] }[202,203] }[204,205] .[205,206] name[206,210] )[210,211] ;[211,212] name[213,220] .[220,221] name[221,224] ([224,225] {[225,226] name[227,231] :[231,232] ([233,234] )[234,235] =>[236,238] num[239,240] }[241,242] .[242,243] name[243,247] .[247,248] name[248,252] )[252,253] ;[253,254] var[255,258] name[259,267] ;[267,268] name[269,277] =[278,279] {[280,281] name[282,286] :[286,287] ([288,289] )[289,290] =>[291,293] num[294,295] }[296,297] .[297,298] name[298,302] ;[302,303] name[304,311] .[311,312] name[312,315] ([315,316] name[316,324] ([324,325] )[325,326] ,[326,327] name[328,336] .[336,337] name[337,341] )[341,342] ;[342,343] function[344,352] name[353,361] ([361,362] )[362,363] {[364,365] return[367,373] {[374,375] name[376,380] :[380,381] ([382,383] )[383,384] =>[385,387] num[388,389] ,[389,390] name[391,396] :[396,397] num[398,399] }[400,401] .[401,402] name[402,406] ;[406,407] }[408,409] name[410,417] .[417,418] name[418,421] ([421,422] name[422,430] ([430,431] )[431,432] ([432,433] )[433,434] )[434,435] ;[435,436] name[437,444] .[444,445] name[445,448] ([448,449] {[449,450] name[451,457] ([457,458] )[458,459] {[460,461] return[462,468] this[469,473] .[473,474] name[474,479] ;[479,480] }[481,482] ,[482,483] name[484,489] :[489,490] num[491,492] }[493,494] .[494,495] name[495,501] ([501,502] )[502,503] )[503,504] ;[504,505] new[506,509] ([510,511] {[511,512] name[513,517] :[517,518] function[519,527] ([528,529] )[529,530] {[531,532] name[533,540] .[540,541] name[541,544] ([544,545] string[545,551|546,550]="made" )[551,552] ;[552,553] }[554,555] }[556,557] .[557,558] name[558,562] )[562,563] ([563,564] )[564,565] ;[565,566] var[567,570] name[571,577] =[578,579] {[580,581] name[582,586] :[586,587] function[588,596] ([597,598] )[598,599] {[600,601] return[602,608] num[609,610] ;[610,611] }[612,613] }[614,615] .[615,616] name[616,620] ;[620,621] name[622,629] .[629,630] name[630,633] ([633,634] name[634,640] ([640,641] )[641,642] )[642,643] ;[643,644] end=645
```

## parses: tree

```
Program[0,645] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,14] name="later"
    params: Identifier[15,18] name="run"
    body: BlockStatement[20,31]
      body: ExpressionStatement[23,29]
        expression: CallExpression[23,28]
          callee: Identifier[23,26] name="run"
  body[1]: ExpressionStatement[32,81]
    expression: CallExpression[32,80]
      callee: Identifier[32,37] name="later"
      arguments: MemberExpression[38,79]
        object: ObjectExpression[38,74]
          properties: Property[40,72] kind="init"
            key: Identifier[40,44] name="done"
            value: ArrowFunctionExpression[46,72] expression
              body: CallExpression[52,72]
                callee: MemberExpression[52,63]
                  object: Identifier[52,59] name="console"
                  property: Identifier[60,63] name="log"
                arguments: Literal[64,71] value="arrow" raw="\"arrow\""
        property: Identifier[75,79] name="done"
  body[2]: ExpressionStatement[82,146]
    expression: CallExpression[82,145]
      callee: Identifier[82,87] name="later"
      arguments: MemberExpression[88,144]
        object: ObjectExpression[88,139]
          properties: Property[90,137] kind="init"
            key: Identifier[90,94] name="done"
            value: FunctionExpression[96,137]
              body: BlockStatement[108,137]
                body: ExpressionStatement[110,135]
                  expression: CallExpression[110,134]
                    callee: MemberExpression[110,121]
                      object: Identifier[110,117] name="console"
                      property: Identifier[118,121] name="log"
                    arguments: UnaryExpression[122,133] prefix operator="typeof"
                      argument: ThisExpression[129,133]
        property: Identifier[140,144] name="done"
  body[3]: ExpressionStatement[147,212]
    expression: CallExpression[147,211]
      callee: Identifier[147,152] name="later"
      arguments: MemberExpression[153,210]
        object: ObjectExpression[153,205]
          properties: Property[155,203] kind="init"
            key: Identifier[155,159] name="done"
            value: FunctionExpression[161,203]
              id: Identifier[170,175] name="named"
              body: BlockStatement[178,203]
                body: ExpressionStatement[180,201]
                  expression: CallExpression[180,200]
                    callee: MemberExpression[180,191]
                      object: Identifier[180,187] name="console"
                      property: Identifier[188,191] name="log"
                    arguments: Literal[192,199] value="named" raw="\"named\""
        property: Identifier[206,210] name="done"
  body[4]: ExpressionStatement[213,254]
    expression: CallExpression[213,253]
      callee: MemberExpression[213,224]
        object: Identifier[213,220] name="console"
        property: Identifier[221,224] name="log"
      arguments: MemberExpression[225,252]
        object: MemberExpression[225,247]
          object: ObjectExpression[225,242]
            properties: Property[227,240] kind="init"
              key: Identifier[227,231] name="read"
              value: ArrowFunctionExpression[233,240] expression
                body: Literal[239,240] value=1 raw="1"
          property: Identifier[243,247] name="read"
        property: Identifier[248,252] name="name"
  body[5]: VariableDeclaration[255,268] kind="var"
    declarations: VariableDeclarator[259,267]
      id: Identifier[259,267] name="assigned"
  body[6]: ExpressionStatement[269,303]
    expression: AssignmentExpression[269,302] operator="="
      left: Identifier[269,277] name="assigned"
      right: MemberExpression[280,302]
        object: ObjectExpression[280,297]
          properties: Property[282,295] kind="init"
            key: Identifier[282,286] name="read"
            value: ArrowFunctionExpression[288,295] expression
              body: Literal[294,295] value=2 raw="2"
        property: Identifier[298,302] name="read"
  body[7]: ExpressionStatement[304,343]
    expression: CallExpression[304,342]
      callee: MemberExpression[304,315]
        object: Identifier[304,311] name="console"
        property: Identifier[312,315] name="log"
      arguments[0]: CallExpression[316,326]
        callee: Identifier[316,324] name="assigned"
      arguments[1]: MemberExpression[328,341]
        object: Identifier[328,336] name="assigned"
        property: Identifier[337,341] name="name"
  body[8]: FunctionDeclaration[344,409]
    id: Identifier[353,361] name="returned"
    body: BlockStatement[364,409]
      body: ReturnStatement[367,407]
        argument: MemberExpression[374,406]
          object: ObjectExpression[374,401]
            properties[0]: Property[376,389] kind="init"
              key: Identifier[376,380] name="read"
              value: ArrowFunctionExpression[382,389] expression
                body: Literal[388,389] value=3 raw="3"
            properties[1]: Property[391,399] kind="init"
              key: Identifier[391,396] name="other"
              value: Literal[398,399] value=4 raw="4"
          property: Identifier[402,406] name="read"
  body[9]: ExpressionStatement[410,436]
    expression: CallExpression[410,435]
      callee: MemberExpression[410,421]
        object: Identifier[410,417] name="console"
        property: Identifier[418,421] name="log"
      arguments: CallExpression[422,434]
        callee: CallExpression[422,432]
          callee: Identifier[422,430] name="returned"
  body[10]: ExpressionStatement[437,505]
    expression: CallExpression[437,504]
      callee: MemberExpression[437,448]
        object: Identifier[437,444] name="console"
        property: Identifier[445,448] name="log"
      arguments: CallExpression[449,503]
        callee: MemberExpression[449,501]
          object: ObjectExpression[449,494]
            properties[0]: Property[451,482] method kind="init"
              key: Identifier[451,457] name="method"
              value: FunctionExpression[457,482]
                body: BlockStatement[460,482]
                  body: ReturnStatement[462,480]
                    argument: MemberExpression[469,479]
                      object: ThisExpression[469,473]
                      property: Identifier[474,479] name="value"
            properties[1]: Property[484,492] kind="init"
              key: Identifier[484,489] name="value"
              value: Literal[491,492] value=5 raw="5"
          property: Identifier[495,501] name="method"
  body[11]: ExpressionStatement[506,566]
    expression: NewExpression[506,565]
      callee: MemberExpression[511,562]
        object: ObjectExpression[511,557]
          properties: Property[513,555] kind="init"
            key: Identifier[513,517] name="make"
            value: FunctionExpression[519,555]
              body: BlockStatement[531,555]
                body: ExpressionStatement[533,553]
                  expression: CallExpression[533,552]
                    callee: MemberExpression[533,544]
                      object: Identifier[533,540] name="console"
                      property: Identifier[541,544] name="log"
                    arguments: Literal[545,551] value="made" raw="\"made\""
        property: Identifier[558,562] name="make"
  body[12]: VariableDeclaration[567,621] kind="var"
    declarations: VariableDeclarator[571,620]
      id: Identifier[571,577] name="opened"
      init: MemberExpression[580,620]
        object: ObjectExpression[580,615]
          properties: Property[582,613] kind="init"
            key: Identifier[582,586] name="read"
            value: FunctionExpression[588,613]
              body: BlockStatement[600,613]
                body: ReturnStatement[602,611]
                  argument: Literal[609,610] value=6 raw="6"
        property: Identifier[616,620] name="read"
  body[13]: ExpressionStatement[622,644]
    expression: CallExpression[622,643]
      callee: MemberExpression[622,633]
        object: Identifier[622,629] name="console"
        property: Identifier[630,633] name="log"
      arguments: CallExpression[634,642]
        callee: Identifier[634,640] name="opened"
```

## prints {"mode":"beautify"}: code

```
function later(run) {
  run();
}
later({ done: () => console.log("arrow") }.done);
later(
  {
    done: function () {
      console.log(typeof this);
    },
  }.done
);
later(
  {
    done: function named() {
      console.log("named");
    },
  }.done
);
console.log({ read: () => 1 }.read.name);
var assigned;
assigned = { read: () => 2 }.read;
console.log(assigned(), assigned.name);
function returned() {
  return { read: () => 3, other: 4 }.read;
}
console.log(returned()());
console.log(
  {
    method() {
      return this.value;
    },
    value: 5,
  }.method()
);
new {
  make: function () {
    console.log("made");
  },
}.make();
var opened =
  {
    read: function () {
      return 6;
    },
  }.read;
console.log(opened());
```

## prints {"mode":"minify"}: code

```
function later(run){run()}later({done:()=>console.log("arrow")}.done);later({done:function(){console.log(typeof this)}}.done);later({done:function named(){console.log("named")}}.done);console.log({read:()=>1}.read.name);var assigned;assigned={read:()=>2}.read;console.log(assigned(),assigned.name);function returned(){return{read:()=>3,other:4}.read}console.log(returned()());console.log({method(){return this.value},value:5}.method());new{make:function(){console.log("made")}}.make;var opened={read:function(){return 6}}.read;console.log(opened());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function later(run){run()}later(()=>console.log("arrow")),later(function(){console.log(typeof this)}),later(function(){console.log("named")}),console.log({read:()=>1}.read.name);var assigned={read:()=>2}.read;console.log(assigned(),assigned.name);function returned(){return()=>3}console.log(returned()()),console.log({method(){return this.value},value:5}.method()),new function(){console.log("made")};var opened={read:function(){return 6}}.read;console.log(opened());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function later(e){e()}later(()=>console.log("arrow")),later(function(){console.log(typeof this)}),later(function(){console.log("named")}),console.log({read:()=>1}.read.name);var assigned={read:()=>2}.read;console.log(assigned(),assigned.name);function returned(){return()=>3}console.log(returned()()),console.log({method(){return this.value},value:5}.method()),new function(){console.log("made")};var opened={read:function(){return 6}}.read;console.log(opened());
```

## prints {"mode":"minify","compress":{},"mangle":false,"keep_fnames":true,"keep_classnames":true}: code

```
function later(run){run()}later({done:()=>console.log("arrow")}.done),later({done:function(){console.log(typeof this)}}.done),later(function named(){console.log("named")}),console.log({read:()=>1}.read.name);var assigned={read:()=>2}.read;console.log(assigned(),assigned.name);function returned(){return{read:()=>3,other:4}.read}console.log(returned()()),console.log({method(){return this.value},value:5}.method()),new{make:function(){console.log("made")}}.make;var opened={read:function(){return 6}}.read;console.log(opened());
```

## prints {"mode":"copy"}: code

```
function later(run) {
	run();
}
later({ done: () => console.log("arrow") }.done);
later({ done: function () { console.log(typeof this); } }.done);
later({ done: function named() { console.log("named"); } }.done);
console.log({ read: () => 1 }.read.name);
var assigned;
assigned = { read: () => 2 }.read;
console.log(assigned(), assigned.name);
function returned() {
	return { read: () => 3, other: 4 }.read;
}
console.log(returned()());
console.log({ method() { return this.value; }, value: 5 }.method());
new ({ make: function () { console.log("made"); } }.make)();
var opened = { read: function () { return 6; } }.read;
console.log(opened());

```
