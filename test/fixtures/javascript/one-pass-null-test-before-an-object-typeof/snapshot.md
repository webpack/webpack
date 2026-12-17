## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] name[35,40] ==/!=/===/!==[41,44] null[45,49] &&[50,52] typeof[53,59] name[60,65] ==/!=/===/!==[66,69] string[70,78|71,77]="object" ;[78,79] }[80,81] function[82,90] name[91,96] ([96,97] name[97,102] )[102,103] {[104,105] return[107,113] null[114,118] ==/!=/===/!==[119,121] name[122,127] &&[128,130] string[131,139|132,138]="object" ==/!=/===/!==[140,142] typeof[143,149] name[150,155] ;[155,156] }[157,158] function[159,167] name[168,177] ([177,178] name[178,183] )[183,184] {[185,186] return[188,194] name[195,200] ==/!=/===/!==[201,204] null[205,209] ||[210,212] typeof[213,219] name[220,225] ==/!=/===/!==[226,229] string[230,238|231,237]="object" ;[238,239] }[240,241] function[242,250] name[251,257] ([257,258] name[258,263] )[263,264] {[265,266] if[268,270] ([271,272] name[272,277] ==/!=/===/!==[278,281] null[282,286] &&[287,289] typeof[290,296] name[297,302] ==/!=/===/!==[303,306] string[307,315|308,314]="object" )[315,316] return[317,323] string[324,332|325,331]="object" ;[332,333] return[335,341] string[342,349|343,348]="other" ;[349,350] }[351,352] function[353,361] name[362,366] ([366,367] name[367,372] )[372,373] {[374,375] return[377,383] name[384,389] ==/!=/===/!==[390,393] null[394,398] &&[399,401] typeof[402,408] name[409,414] ==/!=/===/!==[415,418] string[419,427|420,426]="object" &&[428,430] name[431,436] .[436,437] name[437,440] ;[440,441] }[442,443] function[444,452] name[453,458] ([458,459] name[459,464] ,[464,465] name[466,472] )[472,473] {[474,475] return[477,483] name[484,490] ==/!=/===/!==[491,494] null[495,499] &&[500,502] typeof[503,509] name[510,515] ==/!=/===/!==[516,519] string[520,528|521,527]="object" ;[528,529] }[530,531] var[532,535] name[536,542] =[543,544] [[545,546] null[546,550] ,[550,551] name[552,561] ,[561,562] num[563,564] ,[564,565] string[566,568|567,567]="" ,[568,569] {[570,571] }[571,572] ,[572,573] {[574,575] name[576,579] :[579,580] num[581,582] }[583,584] ,[584,585] [[586,587] ][587,588] ,[588,589] function[590,598] ([599,600] )[600,601] {[602,603] }[603,604] ][604,605] ;[605,606] name[607,614] .[614,615] name[615,618] ([618,619] name[621,627] .[627,628] name[628,631] ([631,632] name[632,640] )[640,641] ,[641,642] name[644,650] .[650,651] name[651,654] ([654,655] name[655,660] )[660,661] ,[661,662] name[664,670] .[670,671] name[671,674] ([674,675] name[675,684] )[684,685] ,[685,686] name[688,694] .[694,695] name[695,698] ([698,699] name[699,705] )[705,706] ,[706,707] name[709,715] .[715,716] name[716,719] ([719,720] name[720,724] )[724,725] ,[725,726] name[728,733] ([733,734] {[734,735] }[735,736] ,[736,737] null[738,742] )[742,743] )[744,745] ;[745,746] end=747
```

## parses: tree

```
Program[0,747] sourceType="module"
  body[0]: FunctionDeclaration[0,81]
    id: Identifier[9,17] name="isObject"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,81]
      body: ReturnStatement[28,79]
        argument: LogicalExpression[35,78] operator="&&"
          left: BinaryExpression[35,49] operator="!=="
            left: Identifier[35,40] name="value"
            right: Literal[45,49] raw="null"
          right: BinaryExpression[53,78] operator="==="
            left: UnaryExpression[53,65] prefix operator="typeof"
              argument: Identifier[60,65] name="value"
            right: Literal[70,78] value="object" raw="\"object\""
  body[1]: FunctionDeclaration[82,158]
    id: Identifier[91,96] name="loose"
    params: Identifier[97,102] name="value"
    body: BlockStatement[104,158]
      body: ReturnStatement[107,156]
        argument: LogicalExpression[114,155] operator="&&"
          left: BinaryExpression[114,127] operator="!="
            left: Literal[114,118] raw="null"
            right: Identifier[122,127] name="value"
          right: BinaryExpression[131,155] operator="=="
            left: Literal[131,139] value="object" raw="\"object\""
            right: UnaryExpression[143,155] prefix operator="typeof"
              argument: Identifier[150,155] name="value"
  body[2]: FunctionDeclaration[159,241]
    id: Identifier[168,177] name="notObject"
    params: Identifier[178,183] name="value"
    body: BlockStatement[185,241]
      body: ReturnStatement[188,239]
        argument: LogicalExpression[195,238] operator="||"
          left: BinaryExpression[195,209] operator="==="
            left: Identifier[195,200] name="value"
            right: Literal[205,209] raw="null"
          right: BinaryExpression[213,238] operator="!=="
            left: UnaryExpression[213,225] prefix operator="typeof"
              argument: Identifier[220,225] name="value"
            right: Literal[230,238] value="object" raw="\"object\""
  body[3]: FunctionDeclaration[242,352]
    id: Identifier[251,257] name="tested"
    params: Identifier[258,263] name="value"
    body: BlockStatement[265,352]
      body[0]: IfStatement[268,333]
        test: LogicalExpression[272,315] operator="&&"
          left: BinaryExpression[272,286] operator="!=="
            left: Identifier[272,277] name="value"
            right: Literal[282,286] raw="null"
          right: BinaryExpression[290,315] operator="==="
            left: UnaryExpression[290,302] prefix operator="typeof"
              argument: Identifier[297,302] name="value"
            right: Literal[307,315] value="object" raw="\"object\""
        consequent: ReturnStatement[317,333]
          argument: Literal[324,332] value="object" raw="\"object\""
      body[1]: ReturnStatement[335,350]
        argument: Literal[342,349] value="other" raw="\"other\""
  body[4]: FunctionDeclaration[353,443]
    id: Identifier[362,366] name="read"
    params: Identifier[367,372] name="value"
    body: BlockStatement[374,443]
      body: ReturnStatement[377,441]
        argument: LogicalExpression[384,440] operator="&&"
          left: LogicalExpression[384,427] operator="&&"
            left: BinaryExpression[384,398] operator="!=="
              left: Identifier[384,389] name="value"
              right: Literal[394,398] raw="null"
            right: BinaryExpression[402,427] operator="==="
              left: UnaryExpression[402,414] prefix operator="typeof"
                argument: Identifier[409,414] name="value"
              right: Literal[419,427] value="object" raw="\"object\""
          right: MemberExpression[431,440]
            object: Identifier[431,436] name="value"
            property: Identifier[437,440] name="key"
  body[5]: FunctionDeclaration[444,531]
    id: Identifier[453,458] name="other"
    params[0]: Identifier[459,464] name="value"
    params[1]: Identifier[466,472] name="second"
    body: BlockStatement[474,531]
      body: ReturnStatement[477,529]
        argument: LogicalExpression[484,528] operator="&&"
          left: BinaryExpression[484,499] operator="!=="
            left: Identifier[484,490] name="second"
            right: Literal[495,499] raw="null"
          right: BinaryExpression[503,528] operator="==="
            left: UnaryExpression[503,515] prefix operator="typeof"
              argument: Identifier[510,515] name="value"
            right: Literal[520,528] value="object" raw="\"object\""
  body[6]: VariableDeclaration[532,606] kind="var"
    declarations: VariableDeclarator[536,605]
      id: Identifier[536,542] name="values"
      init: ArrayExpression[545,605]
        elements[0]: Literal[546,550] raw="null"
        elements[1]: Identifier[552,561] name="undefined"
        elements[2]: Literal[563,564] value=0 raw="0"
        elements[3]: Literal[566,568] raw="\"\""
        elements[4]: ObjectExpression[570,572]
        elements[5]: ObjectExpression[574,584]
          properties: Property[576,582] kind="init"
            key: Identifier[576,579] name="key"
            value: Literal[581,582] value=1 raw="1"
        elements[6]: ArrayExpression[586,588]
        elements[7]: FunctionExpression[590,604]
          body: BlockStatement[602,604]
  body[7]: ExpressionStatement[607,746]
    expression: CallExpression[607,745]
      callee: MemberExpression[607,618]
        object: Identifier[607,614] name="console"
        property: Identifier[615,618] name="log"
      arguments[0]: CallExpression[621,641]
        callee: MemberExpression[621,631]
          object: Identifier[621,627] name="values"
          property: Identifier[628,631] name="map"
        arguments: Identifier[632,640] name="isObject"
      arguments[1]: CallExpression[644,661]
        callee: MemberExpression[644,654]
          object: Identifier[644,650] name="values"
          property: Identifier[651,654] name="map"
        arguments: Identifier[655,660] name="loose"
      arguments[2]: CallExpression[664,685]
        callee: MemberExpression[664,674]
          object: Identifier[664,670] name="values"
          property: Identifier[671,674] name="map"
        arguments: Identifier[675,684] name="notObject"
      arguments[3]: CallExpression[688,706]
        callee: MemberExpression[688,698]
          object: Identifier[688,694] name="values"
          property: Identifier[695,698] name="map"
        arguments: Identifier[699,705] name="tested"
      arguments[4]: CallExpression[709,725]
        callee: MemberExpression[709,719]
          object: Identifier[709,715] name="values"
          property: Identifier[716,719] name="map"
        arguments: Identifier[720,724] name="read"
      arguments[5]: CallExpression[728,743]
        callee: Identifier[728,733] name="other"
        arguments[0]: ObjectExpression[734,736]
        arguments[1]: Literal[738,742] raw="null"
```

## prints {"mode":"beautify"}: code

```
function isObject(value) {
  return value !== null && typeof value === "object";
}
function loose(value) {
  return null != value && "object" == typeof value;
}
function notObject(value) {
  return value === null || typeof value !== "object";
}
function tested(value) {
  if (value !== null && typeof value === "object") return "object";
  return "other";
}
function read(value) {
  return value !== null && typeof value === "object" && value.key;
}
function other(value, second) {
  return second !== null && typeof value === "object";
}
var values = [null, undefined, 0, "", {}, { key: 1 }, [], function () {}];
console.log(
  values.map(isObject),
  values.map(loose),
  values.map(notObject),
  values.map(tested),
  values.map(read),
  other({}, null)
);
```

## prints {"mode":"minify"}: code

```
function isObject(value){return value!==null&&typeof value==="object"}function loose(value){return null!=value&&"object"==typeof value}function notObject(value){return value===null||typeof value!=="object"}function tested(value){if(value!==null&&typeof value==="object")return"object";return"other"}function read(value){return value!==null&&typeof value==="object"&&value.key}function other(value,second){return second!==null&&typeof value==="object"}var values=[null,undefined,0,"",{},{key:1},[],function(){}];console.log(values.map(isObject),values.map(loose),values.map(notObject),values.map(tested),values.map(read),other({},null));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function isObject(value){return!!value&&"object"==typeof value}function loose(value){return!!value&&"object"==typeof value}function notObject(value){return!value||"object"!=typeof value}function tested(value){return value&&"object"==typeof value?"object":"other"}function read(value){return!!value&&"object"==typeof value&&value.key}function other(value,second){return second!==null&&"object"==typeof value}var values=[null,void 0,0,"",{},{key:1},[],function(){}];console.log(values.map(isObject),values.map(loose),values.map(notObject),values.map(tested),values.map(read),other({},null));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function isObject(e){return!!e&&"object"==typeof e}function loose(e){return!!e&&"object"==typeof e}function notObject(e){return!e||"object"!=typeof e}function tested(e){return e&&"object"==typeof e?"object":"other"}function read(e){return!!e&&"object"==typeof e&&e.key}function other(e,u){return u!==null&&"object"==typeof e}var values=[null,void 0,0,"",{},{key:1},[],function(){}];console.log(values.map(isObject),values.map(loose),values.map(notObject),values.map(tested),values.map(read),other({},null));
```

## prints {"mode":"copy"}: code

```
function isObject(value) {
	return value !== null && typeof value === "object";
}
function loose(value) {
	return null != value && "object" == typeof value;
}
function notObject(value) {
	return value === null || typeof value !== "object";
}
function tested(value) {
	if (value !== null && typeof value === "object") return "object";
	return "other";
}
function read(value) {
	return value !== null && typeof value === "object" && value.key;
}
function other(value, second) {
	return second !== null && typeof value === "object";
}
var values = [null, undefined, 0, "", {}, { key: 1 }, [], function () {}];
console.log(
	values.map(isObject),
	values.map(loose),
	values.map(notObject),
	values.map(tested),
	values.map(read),
	other({}, null)
);

```
