## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,19] )[19,20] {[21,22] const[24,29] name[30,34] =[35,36] name[37,41] .[41,42] name[42,53] ([53,54] )[54,55] ;[55,56] const[58,63] name[64,68] =[69,70] string[71,79|72,78]="line 2" .[79,80] name[80,91] ([91,92] )[92,93] ;[93,94] return[96,102] `[103,104] template[104,104] ${[104,106] name[106,110] }[110,111] template[111,113]="\n" ${[113,115] name[115,119] }[119,120] template[120,120] `[120,121] ;[121,122] }[123,124] function[125,133] name[134,141] ([141,142] name[142,146] )[146,147] {[148,149] const[151,156] name[157,161] =[162,163] name[164,168] .[168,169] name[169,173] ([173,174] )[174,175] ;[175,176] const[178,183] name[184,188] =[189,190] string[191,194|192,193]="k" ;[194,195] return[197,203] `[204,205] template[205,205] ${[205,207] name[207,211] }[211,212] template[212,212] ${[212,214] name[214,218] }[218,219] template[219,219] `[219,220] ;[220,221] }[222,223] function[224,232] name[233,239] ([239,240] name[240,244] )[244,245] {[246,247] const[249,254] name[255,259] =[260,261] name[262,266] .[266,267] name[267,271] ([271,272] )[272,273] ;[273,274] const[276,281] name[282,286] =[287,288] num[289,290] ;[290,291] return[293,299] `[300,301] template[301,302] ${[302,304] name[304,308] }[308,309] template[309,310] ${[310,312] name[312,316] }[316,317] template[317,318] `[318,319] ;[319,320] }[321,322] function[323,331] name[332,336] ([336,337] name[337,343] ,[343,344] name[345,348] )[348,349] {[350,351] const[353,358] name[359,363] =[364,365] name[366,372] .[372,373] name[373,381] ([381,382] )[382,383] ;[383,384] const[386,391] name[392,396] =[397,398] name[399,402] .[402,403] name[403,409] ;[409,410] return[412,418] `[419,420] template[420,420] ${[420,422] name[422,426] }[426,427] template[427,427] ${[427,429] name[429,433] }[433,434] template[434,434] `[434,435] ;[435,436] }[437,438] var[439,442] name[443,447] =[448,449] [[450,451] ][451,452] ;[452,453] var[454,457] name[458,465] =[466,467] {[468,469] name[471,479] ([479,480] )[480,481] {[482,483] name[486,490] .[490,491] name[491,495] ([495,496] string[496,506|497,505]="toString" )[506,507] ;[507,508] return[511,517] string[518,527|519,526]="counted" ;[527,528] }[530,531] }[532,533] ;[533,534] function[535,543] name[544,552] ([552,553] name[553,557] )[557,558] {[559,560] const[562,567] name[568,572] =[573,574] name[575,579] .[579,580] name[580,586] ;[586,587] return[589,595] `[596,597] template[597,597] ${[597,599] name[599,603] }[603,604] template[604,604] ${[604,606] name[606,610] }[610,611] template[611,611] `[611,612] ;[612,613] }[614,615] name[616,623] .[623,624] name[624,627] ([627,628] name[628,633] ([633,634] string[634,637|635,636]="a" )[637,638] ,[638,639] name[640,647] ([647,648] string[648,653|649,652]=" b " )[653,654] ,[654,655] name[656,662] ([662,663] string[663,668|664,667]=" c " )[668,669] ,[669,670] name[671,675] ([675,676] num[676,677] ,[677,678] string[679,683|680,682]="de" )[683,684] )[684,685] ;[685,686] name[687,694] .[694,695] name[695,698] ([698,699] name[699,707] ([707,708] name[708,715] )[715,716] ,[716,717] name[718,722] .[722,723] name[723,727] ([727,728] )[728,729] )[729,730] ;[730,731] end=732
```

## parses: tree

```
Program[0,732] sourceType="module"
  body[0]: FunctionDeclaration[0,124]
    id: Identifier[9,14] name="upper"
    params: Identifier[15,19] name="text"
    body: BlockStatement[21,124]
      body[0]: VariableDeclaration[24,56] kind="const"
        declarations: VariableDeclarator[30,55]
          id: Identifier[30,34] name="head"
          init: CallExpression[37,55]
            callee: MemberExpression[37,53]
              object: Identifier[37,41] name="text"
              property: Identifier[42,53] name="toUpperCase"
      body[1]: VariableDeclaration[58,94] kind="const"
        declarations: VariableDeclarator[64,93]
          id: Identifier[64,68] name="tail"
          init: CallExpression[71,93]
            callee: MemberExpression[71,91]
              object: Literal[71,79] value="line 2" raw="\"line 2\""
              property: Identifier[80,91] name="toUpperCase"
      body[2]: ReturnStatement[96,122]
        argument: TemplateLiteral[103,121]
          quasis[0]: TemplateElement[104,104] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[111,113] value={"raw":"\\n","cooked":"\n"}
          quasis[2]: TemplateElement[120,120] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[106,110] name="head"
          expressions[1]: Identifier[115,119] name="tail"
  body[1]: FunctionDeclaration[125,223]
    id: Identifier[134,141] name="literal"
    params: Identifier[142,146] name="text"
    body: BlockStatement[148,223]
      body[0]: VariableDeclaration[151,176] kind="const"
        declarations: VariableDeclarator[157,175]
          id: Identifier[157,161] name="head"
          init: CallExpression[164,175]
            callee: MemberExpression[164,173]
              object: Identifier[164,168] name="text"
              property: Identifier[169,173] name="trim"
      body[1]: VariableDeclaration[178,195] kind="const"
        declarations: VariableDeclarator[184,194]
          id: Identifier[184,188] name="tail"
          init: Literal[191,194] value="k" raw="\"k\""
      body[2]: ReturnStatement[197,221]
        argument: TemplateLiteral[204,220]
          quasis[0]: TemplateElement[205,205] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[212,212] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[219,219] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[207,211] name="head"
          expressions[1]: Identifier[214,218] name="tail"
  body[2]: FunctionDeclaration[224,322]
    id: Identifier[233,239] name="number"
    params: Identifier[240,244] name="text"
    body: BlockStatement[246,322]
      body[0]: VariableDeclaration[249,274] kind="const"
        declarations: VariableDeclarator[255,273]
          id: Identifier[255,259] name="head"
          init: CallExpression[262,273]
            callee: MemberExpression[262,271]
              object: Identifier[262,266] name="text"
              property: Identifier[267,271] name="trim"
      body[1]: VariableDeclaration[276,291] kind="const"
        declarations: VariableDeclarator[282,290]
          id: Identifier[282,286] name="tail"
          init: Literal[289,290] value=2 raw="2"
      body[2]: ReturnStatement[293,320]
        argument: TemplateLiteral[300,319]
          quasis[0]: TemplateElement[301,302] value={"raw":"<","cooked":"<"}
          quasis[1]: TemplateElement[309,310] value={"raw":"|","cooked":"|"}
          quasis[2]: TemplateElement[317,318] value={"raw":">","cooked":">"} tail
          expressions[0]: Identifier[304,308] name="head"
          expressions[1]: Identifier[312,316] name="tail"
  body[3]: FunctionDeclaration[323,438]
    id: Identifier[332,336] name="read"
    params[0]: Identifier[337,343] name="object"
    params[1]: Identifier[345,348] name="key"
    body: BlockStatement[350,438]
      body[0]: VariableDeclaration[353,384] kind="const"
        declarations: VariableDeclarator[359,383]
          id: Identifier[359,363] name="head"
          init: CallExpression[366,383]
            callee: MemberExpression[366,381]
              object: Identifier[366,372] name="object"
              property: Identifier[373,381] name="toString"
      body[1]: VariableDeclaration[386,410] kind="const"
        declarations: VariableDeclarator[392,409]
          id: Identifier[392,396] name="tail"
          init: MemberExpression[399,409]
            object: Identifier[399,402] name="key"
            property: Identifier[403,409] name="length"
      body[2]: ReturnStatement[412,436]
        argument: TemplateLiteral[419,435]
          quasis[0]: TemplateElement[420,420] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[427,427] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[434,434] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[422,426] name="head"
          expressions[1]: Identifier[429,433] name="tail"
  body[4]: VariableDeclaration[439,453] kind="var"
    declarations: VariableDeclarator[443,452]
      id: Identifier[443,447] name="seen"
      init: ArrayExpression[450,452]
  body[5]: VariableDeclaration[454,534] kind="var"
    declarations: VariableDeclarator[458,533]
      id: Identifier[458,465] name="counted"
      init: ObjectExpression[468,533]
        properties: Property[471,531] method kind="init"
          key: Identifier[471,479] name="toString"
          value: FunctionExpression[479,531]
            body: BlockStatement[482,531]
              body[0]: ExpressionStatement[486,508]
                expression: CallExpression[486,507]
                  callee: MemberExpression[486,495]
                    object: Identifier[486,490] name="seen"
                    property: Identifier[491,495] name="push"
                  arguments: Literal[496,506] value="toString" raw="\"toString\""
              body[1]: ReturnStatement[511,528]
                argument: Literal[518,527] value="counted" raw="\"counted\""
  body[6]: FunctionDeclaration[535,615]
    id: Identifier[544,552] name="converts"
    params: Identifier[553,557] name="text"
    body: BlockStatement[559,615]
      body[0]: VariableDeclaration[562,587] kind="const"
        declarations: VariableDeclarator[568,586]
          id: Identifier[568,572] name="tail"
          init: MemberExpression[575,586]
            object: Identifier[575,579] name="seen"
            property: Identifier[580,586] name="length"
      body[1]: ReturnStatement[589,613]
        argument: TemplateLiteral[596,612]
          quasis[0]: TemplateElement[597,597] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[604,604] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[611,611] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[599,603] name="text"
          expressions[1]: Identifier[606,610] name="tail"
  body[7]: ExpressionStatement[616,686]
    expression: CallExpression[616,685]
      callee: MemberExpression[616,627]
        object: Identifier[616,623] name="console"
        property: Identifier[624,627] name="log"
      arguments[0]: CallExpression[628,638]
        callee: Identifier[628,633] name="upper"
        arguments: Literal[634,637] value="a" raw="\"a\""
      arguments[1]: CallExpression[640,654]
        callee: Identifier[640,647] name="literal"
        arguments: Literal[648,653] value=" b " raw="\" b \""
      arguments[2]: CallExpression[656,669]
        callee: Identifier[656,662] name="number"
        arguments: Literal[663,668] value=" c " raw="\" c \""
      arguments[3]: CallExpression[671,684]
        callee: Identifier[671,675] name="read"
        arguments[0]: Literal[676,677] value=1 raw="1"
        arguments[1]: Literal[679,683] value="de" raw="\"de\""
  body[8]: ExpressionStatement[687,731]
    expression: CallExpression[687,730]
      callee: MemberExpression[687,698]
        object: Identifier[687,694] name="console"
        property: Identifier[695,698] name="log"
      arguments[0]: CallExpression[699,716]
        callee: Identifier[699,707] name="converts"
        arguments: Identifier[708,715] name="counted"
      arguments[1]: CallExpression[718,729]
        callee: MemberExpression[718,727]
          object: Identifier[718,722] name="seen"
          property: Identifier[723,727] name="join"
```

## prints {"mode":"beautify"}: code

```
function upper(text) {
  const head = text.toUpperCase();
  const tail = "line 2".toUpperCase();
  return `${head}\n${tail}`;
}
function literal(text) {
  const head = text.trim();
  const tail = "k";
  return `${head}${tail}`;
}
function number(text) {
  const head = text.trim();
  const tail = 2;
  return `<${head}|${tail}>`;
}
function read(object, key) {
  const head = object.toString();
  const tail = key.length;
  return `${head}${tail}`;
}
var seen = [];
var counted =
  {
    toString() {
      seen.push("toString");
      return "counted";
    }
  };
function converts(text) {
  const tail = seen.length;
  return `${text}${tail}`;
}
console.log(upper("a"), literal(" b "), number(" c "), read(1, "de"));
console.log(converts(counted), seen.join());
```

## prints {"mode":"minify"}: code

```
function upper(text){const head=text.toUpperCase();const tail="line 2".toUpperCase();return`${head}\n${tail}`}function literal(text){const head=text.trim();const tail="k";return`${head}${tail}`}function number(text){const head=text.trim();const tail=2;return`<${head}|${tail}>`}function read(object,key){const head=object.toString();const tail=key.length;return`${head}${tail}`}var seen=[];var counted={toString(){seen.push("toString");return"counted"}};function converts(text){const tail=seen.length;return`${text}${tail}`}console.log(upper("a"),literal(" b "),number(" c "),read(1,"de"));console.log(converts(counted),seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var t=[];console.log("A\nLINE 2","bk","<c|2>",function(){let n="1",o="de".length;return`${n}${o}`}()),console.log(function(e){let n=t.length;return`${e}${n}`}({toString:()=>(t.push("toString"),"counted")}),t.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function upper(text){return`${text.toUpperCase()}\nLINE 2`}function literal(text){return`${text.trim()}k`}function number(text){return`<${text.trim()}|2>`}function read(object,key){let head=object.toString(),tail=key.length;return`${head}${tail}`}var seen=[],counted={toString:()=>(seen.push("toString"),"counted")};function converts(text){let tail=seen.length;return`${text}${tail}`}console.log(upper("a"),literal(" b "),number(" c "),read(1,"de")),console.log(converts(counted),seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
function upper(text){return`${text.toUpperCase()}\nLINE 2`}function literal(text){return`${text.trim()}k`}function number(text){return`<${text.trim()}|2>`}function read(object,key){let head=object.toString(),tail=key.length;return`${head}${tail}`}var seen=[];function converts(text){let tail=seen.length;return`${text}${tail}`}console.log(upper("a"),literal(" b "),number(" c "),read(1,"de")),console.log(converts({toString:()=>(seen.push("toString"),"counted")}),seen.join());
```

## prints {"mode":"copy"}: code

```
function upper(text) {
	const head = text.toUpperCase();
	const tail = "line 2".toUpperCase();
	return `${head}\n${tail}`;
}
function literal(text) {
	const head = text.trim();
	const tail = "k";
	return `${head}${tail}`;
}
function number(text) {
	const head = text.trim();
	const tail = 2;
	return `<${head}|${tail}>`;
}
function read(object, key) {
	const head = object.toString();
	const tail = key.length;
	return `${head}${tail}`;
}
var seen = [];
var counted = {
	toString() {
		seen.push("toString");
		return "counted";
	}
};
function converts(text) {
	const tail = seen.length;
	return `${text}${tail}`;
}
console.log(upper("a"), literal(" b "), number(" c "), read(1, "de"));
console.log(converts(counted), seen.join());

```
