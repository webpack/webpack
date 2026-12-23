## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] return[19,25] typeof[26,32] name[33,38] ==/!=/===/!==[39,42] string[43,54|44,53]="undefined" ;[54,55] }[56,57] name[58,61] name[62,67] =[68,69] {[70,71] }[71,72] ;[72,73] name[74,81] .[81,82] name[82,85] ([85,86] string[86,93|87,92]="later" ,[93,94] name[95,100] ([100,101] )[101,102] )[102,103] ;[103,104] const[105,110] name[111,119] =[120,121] class[122,127] {[128,129] name[130,135] =[136,137] typeof[138,144] name[145,156] ==/!=/===/!==[157,160] string[161,172|162,171]="undefined" ;[172,173] }[174,175] ;[175,176] name[177,180] name[181,192] =[193,194] {[195,196] }[196,197] ;[197,198] name[199,206] .[206,207] name[207,210] ([210,211] string[211,218|212,217]="field" ,[218,219] new[220,223] name[224,232] ([232,233] )[233,234] .[234,235] name[235,240] )[240,241] ;[241,242] name[243,246] name[247,255] ;[255,256] name[257,264] .[264,265] name[265,268] ([268,269] string[269,282|270,281]="initialized" ,[282,283] typeof[284,290] name[291,299] ==/!=/===/!==[300,303] string[304,315|305,314]="undefined" )[315,316] ;[316,317] function[318,326] name[327,335] ([335,336] )[336,337] {[338,339] return[340,346] ([347,348] )[348,349] =>[350,352] typeof[353,359] name[360,366] ==/!=/===/!==[367,370] string[371,382|372,381]="undefined" ;[382,383] }[384,385] const[386,391] name[392,400] =[401,402] name[403,411] ([411,412] )[412,413] ;[413,414] name[415,418] name[419,425] =[426,427] {[428,429] }[429,430] ;[430,431] name[432,439] .[439,440] name[440,443] ([443,444] string[444,454|445,453]="callback" ,[454,455] name[456,464] ([464,465] )[465,466] )[466,467] ;[467,468] try[469,472] {[473,474] name[475,482] .[482,483] name[483,486] ([486,487] typeof[487,493] name[494,499] ==/!=/===/!==[500,503] string[504,515|505,514]="undefined" )[515,516] ;[516,517] name[518,521] name[522,527] ;[527,528] }[529,530] catch[531,536] ([537,538] name[538,543] )[543,544] {[545,546] name[547,554] .[554,555] name[555,558] ([558,559] string[559,564|560,563]="let" ,[564,565] name[566,571] .[571,572] name[572,576] )[576,577] ;[577,578] }[579,580] try[581,584] {[585,586] name[587,594] .[594,595] name[595,598] ([598,599] typeof[599,605] name[606,612] ==/!=/===/!==[613,616] string[617,628|618,627]="undefined" )[628,629] ;[629,630] const[631,636] name[637,643] =[644,645] num[646,647] ;[647,648] }[649,650] catch[651,656] ([657,658] name[658,663] )[663,664] {[665,666] name[667,674] .[674,675] name[675,678] ([678,679] string[679,686|680,685]="const" ,[686,687] name[688,693] .[693,694] name[694,698] )[698,699] ;[699,700] }[701,702] end=703
```

## parses: tree

```
Program[0,703] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,14] name="later"
    body: BlockStatement[17,57]
      body: ReturnStatement[19,55]
        argument: BinaryExpression[26,54] operator="==="
          left: UnaryExpression[26,38] prefix operator="typeof"
            argument: Identifier[33,38] name="value"
          right: Literal[43,54] value="undefined" raw="\"undefined\""
  body[1]: VariableDeclaration[58,73] kind="let"
    declarations: VariableDeclarator[62,72]
      id: Identifier[62,67] name="value"
      init: ObjectExpression[70,72]
  body[2]: ExpressionStatement[74,104]
    expression: CallExpression[74,103]
      callee: MemberExpression[74,85]
        object: Identifier[74,81] name="console"
        property: Identifier[82,85] name="log"
      arguments[0]: Literal[86,93] value="later" raw="\"later\""
      arguments[1]: CallExpression[95,102]
        callee: Identifier[95,100] name="later"
  body[3]: VariableDeclaration[105,176] kind="const"
    declarations: VariableDeclarator[111,175]
      id: Identifier[111,119] name="Deferred"
      init: ClassExpression[122,175]
        body: ClassBody[128,175]
          body: PropertyDefinition[130,173]
            key: Identifier[130,135] name="field"
            value: BinaryExpression[138,172] operator="==="
              left: UnaryExpression[138,156] prefix operator="typeof"
                argument: Identifier[145,156] name="initialized"
              right: Literal[161,172] value="undefined" raw="\"undefined\""
  body[4]: VariableDeclaration[177,198] kind="let"
    declarations: VariableDeclarator[181,197]
      id: Identifier[181,192] name="initialized"
      init: ObjectExpression[195,197]
  body[5]: ExpressionStatement[199,242]
    expression: CallExpression[199,241]
      callee: MemberExpression[199,210]
        object: Identifier[199,206] name="console"
        property: Identifier[207,210] name="log"
      arguments[0]: Literal[211,218] value="field" raw="\"field\""
      arguments[1]: MemberExpression[220,240]
        object: NewExpression[220,234]
          callee: Identifier[224,232] name="Deferred"
        property: Identifier[235,240] name="field"
  body[6]: VariableDeclaration[243,256] kind="let"
    declarations: VariableDeclarator[247,255]
      id: Identifier[247,255] name="existing"
  body[7]: ExpressionStatement[257,317]
    expression: CallExpression[257,316]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments[0]: Literal[269,282] value="initialized" raw="\"initialized\""
      arguments[1]: BinaryExpression[284,315] operator="==="
        left: UnaryExpression[284,299] prefix operator="typeof"
          argument: Identifier[291,299] name="existing"
        right: Literal[304,315] value="undefined" raw="\"undefined\""
  body[8]: FunctionDeclaration[318,385]
    id: Identifier[327,335] name="deferred"
    body: BlockStatement[338,385]
      body: ReturnStatement[340,383]
        argument: ArrowFunctionExpression[347,382] expression
          body: BinaryExpression[353,382] operator="==="
            left: UnaryExpression[353,366] prefix operator="typeof"
              argument: Identifier[360,366] name="closed"
            right: Literal[371,382] value="undefined" raw="\"undefined\""
  body[9]: VariableDeclaration[386,414] kind="const"
    declarations: VariableDeclarator[392,413]
      id: Identifier[392,400] name="callback"
      init: CallExpression[403,413]
        callee: Identifier[403,411] name="deferred"
  body[10]: VariableDeclaration[415,431] kind="let"
    declarations: VariableDeclarator[419,430]
      id: Identifier[419,425] name="closed"
      init: ObjectExpression[428,430]
  body[11]: ExpressionStatement[432,468]
    expression: CallExpression[432,467]
      callee: MemberExpression[432,443]
        object: Identifier[432,439] name="console"
        property: Identifier[440,443] name="log"
      arguments[0]: Literal[444,454] value="callback" raw="\"callback\""
      arguments[1]: CallExpression[456,466]
        callee: Identifier[456,464] name="callback"
  body[12]: TryStatement[469,580]
    block: BlockStatement[473,530]
      body[0]: ExpressionStatement[475,517]
        expression: CallExpression[475,516]
          callee: MemberExpression[475,486]
            object: Identifier[475,482] name="console"
            property: Identifier[483,486] name="log"
          arguments: BinaryExpression[487,515] operator="!=="
            left: UnaryExpression[487,499] prefix operator="typeof"
              argument: Identifier[494,499] name="first"
            right: Literal[504,515] value="undefined" raw="\"undefined\""
      body[1]: VariableDeclaration[518,528] kind="let"
        declarations: VariableDeclarator[522,527]
          id: Identifier[522,527] name="first"
    handler: CatchClause[531,580]
      param: Identifier[538,543] name="error"
      body: BlockStatement[545,580]
        body: ExpressionStatement[547,578]
          expression: CallExpression[547,577]
            callee: MemberExpression[547,558]
              object: Identifier[547,554] name="console"
              property: Identifier[555,558] name="log"
            arguments[0]: Literal[559,564] value="let" raw="\"let\""
            arguments[1]: MemberExpression[566,576]
              object: Identifier[566,571] name="error"
              property: Identifier[572,576] name="name"
  body[13]: TryStatement[581,702]
    block: BlockStatement[585,650]
      body[0]: ExpressionStatement[587,630]
        expression: CallExpression[587,629]
          callee: MemberExpression[587,598]
            object: Identifier[587,594] name="console"
            property: Identifier[595,598] name="log"
          arguments: BinaryExpression[599,628] operator="==="
            left: UnaryExpression[599,612] prefix operator="typeof"
              argument: Identifier[606,612] name="second"
            right: Literal[617,628] value="undefined" raw="\"undefined\""
      body[1]: VariableDeclaration[631,648] kind="const"
        declarations: VariableDeclarator[637,647]
          id: Identifier[637,643] name="second"
          init: Literal[646,647] value=1 raw="1"
    handler: CatchClause[651,702]
      param: Identifier[658,663] name="error"
      body: BlockStatement[665,702]
        body: ExpressionStatement[667,700]
          expression: CallExpression[667,699]
            callee: MemberExpression[667,678]
              object: Identifier[667,674] name="console"
              property: Identifier[675,678] name="log"
            arguments[0]: Literal[679,686] value="const" raw="\"const\""
            arguments[1]: MemberExpression[688,698]
              object: Identifier[688,693] name="error"
              property: Identifier[694,698] name="name"
```

## prints {"mode":"beautify"}: code

```
function later() {
  return typeof value === "undefined";
}
let value = {};
console.log("later", later());
const Deferred = class {
  field=typeof initialized === "undefined";
};
let initialized = {};
console.log("field", (new Deferred()).field);
let existing;
console.log("initialized", typeof existing === "undefined");
function deferred() {
  return () => typeof closed === "undefined";
}
const callback = deferred();
let closed = {};
console.log("callback", callback());
try {
  console.log(typeof first !== "undefined");
  let first;
} catch (error) {
  console.log("let", error.name);
}
try {
  console.log(typeof second === "undefined");
  const second = 1;
} catch (error) {
  console.log("const", error.name);
}
```

## prints {"mode":"minify"}: code

```
function later(){return typeof value==="undefined"}let value={};console.log("later",later());const Deferred=class{field=typeof initialized==="undefined"};let initialized={};console.log("field",(new Deferred).field);let existing;console.log("initialized",typeof existing==="undefined");function deferred(){return()=>typeof closed==="undefined"}const callback=deferred();let closed={};console.log("callback",callback());try{console.log(typeof first!=="undefined");let first}catch(error){console.log("let",error.name)}try{console.log(typeof second==="undefined");const second=1}catch(error){console.log("const",error.name)}
```

## prints {"mode":"minify","ecma":2022,"module":false,"sourceType":"script","compress":{"ecma":2022},"mangle":true}: code

```
function later(){return typeof value>`u`}let value={};console.log(`later`,later());const Deferred=class{field=typeof initialized>`u`};let initialized={};console.log(`field`,(new Deferred).field);let existing;console.log(`initialized`,typeof existing>`u`);function deferred(){return()=>typeof closed>`u`}const callback=deferred();let closed={};console.log(`callback`,callback());try{console.log(e!==void 0);let e}catch(e){console.log(`let`,e.name)}try{console.log(e===void 0);let e=1}catch(e){console.log(`const`,e.name)}
```

## prints {"mode":"copy"}: code

```
function later() { return typeof value === "undefined"; }
let value = {};
console.log("later", later());
const Deferred = class { field = typeof initialized === "undefined"; };
let initialized = {};
console.log("field", new Deferred().field);
let existing;
console.log("initialized", typeof existing === "undefined");
function deferred() { return () => typeof closed === "undefined"; }
const callback = deferred();
let closed = {};
console.log("callback", callback());
try { console.log(typeof first !== "undefined"); let first; }
catch (error) { console.log("let", error.name); }
try { console.log(typeof second === "undefined"); const second = 1; }
catch (error) { console.log("const", error.name); }

```
