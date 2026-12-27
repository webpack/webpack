## tokenizes: tokens

```
var[0,3] name[4,13] =[14,15] function[16,24] ([25,26] name[26,36] )[36,37] {[38,39] var[41,44] name[45,50] ;[50,51] return[53,59] typeof[60,66] ([67,68] ([68,69] name[69,74] =[75,76] name[77,87] [[87,88] num[88,89] ][89,90] )[90,91] ==/!=/===/!==[92,95] null[96,100] ||[101,103] name[104,109] ==/!=/===/!==[110,113] void[114,118] num[119,120] ?[123,124] void[125,129] num[130,131] :[134,135] name[136,141] .[141,142] name[142,147] )[147,148] ;[148,149] }[150,151] ;[151,152] var[153,156] name[157,165] =[166,167] function[168,176] ([177,178] name[178,188] )[188,189] {[190,191] var[193,196] name[197,202] ;[202,203] return[205,211] typeof[212,218] ([219,220] ([220,221] name[221,226] =[227,228] name[229,239] [[239,240] num[240,241] ][241,242] )[242,243] ==/!=/===/!==[244,246] null[247,251] ?[252,253] void[254,258] num[259,260] :[261,262] name[263,268] .[268,269] name[269,274] ([274,275] )[275,276] )[276,277] ;[277,278] }[279,280] ;[280,281] var[282,285] name[286,294] =[295,296] function[297,305] ([306,307] name[307,317] )[317,318] {[319,320] var[322,325] name[326,331] ;[331,332] return[334,340] typeof[341,347] ([348,349] ([349,350] name[350,355] =[356,357] name[358,368] [[368,369] num[369,370] ][370,371] )[371,372] ==/!=/===/!==[373,375] null[376,380] ?[381,382] name[383,388] .[388,389] name[389,394] :[395,396] void[397,401] num[402,403] )[403,404] ;[404,405] }[406,407] ;[407,408] name[409,416] .[416,417] name[417,420] ([420,421] name[421,430] ([430,431] [[431,432] {[432,433] name[434,439] :[439,440] string[441,444|442,443]="x" }[445,446] ][446,447] )[447,448] ,[448,449] name[450,459] ([459,460] [[460,461] ][461,462] )[462,463] ,[463,464] name[465,474] ([474,475] [[475,476] null[476,480] ][480,481] )[481,482] )[482,483] ;[483,484] name[485,492] .[492,493] name[493,496] ([496,497] name[499,507] ([507,508] [[508,509] {[512,513] name[517,522] :[522,523] function[524,532] ([533,534] )[534,535] {[536,537] return[542,548] num[549,550] ;[550,551] }[555,556] }[559,560] ][562,563] )[563,564] ,[564,565] name[567,575] ([575,576] [[576,577] ][577,578] )[578,579] )[580,581] ;[581,582] name[583,590] .[590,591] name[591,594] ([594,595] name[595,603] ([603,604] [[604,605] {[605,606] name[607,612] :[612,613] string[614,617|615,616]="x" }[618,619] ][619,620] )[620,621] ,[621,622] name[623,631] ([631,632] [[632,633] ][633,634] )[634,635] )[635,636] ;[636,637] end=638
```

## parses: tree

```
Program[0,638] sourceType="module"
  body[0]: VariableDeclaration[0,152] kind="var"
    declarations: VariableDeclarator[4,151]
      id: Identifier[4,13] name="labelKind"
      init: FunctionExpression[16,151]
        params: Identifier[26,36] name="categories"
        body: BlockStatement[38,151]
          body[0]: VariableDeclaration[41,51] kind="var"
            declarations: VariableDeclarator[45,50]
              id: Identifier[45,50] name="value"
          body[1]: ReturnStatement[53,149]
            argument: UnaryExpression[60,148] prefix operator="typeof"
              argument: ConditionalExpression[68,147]
                test: LogicalExpression[68,120] operator="||"
                  left: BinaryExpression[68,100] operator="==="
                    left: AssignmentExpression[69,90] operator="="
                      left: Identifier[69,74] name="value"
                      right: MemberExpression[77,90] computed
                        object: Identifier[77,87] name="categories"
                        property: Literal[88,89] value=0 raw="0"
                    right: Literal[96,100] raw="null"
                  right: BinaryExpression[104,120] operator="==="
                    left: Identifier[104,109] name="value"
                    right: UnaryExpression[114,120] prefix operator="void"
                      argument: Literal[119,120] value=0 raw="0"
                consequent: UnaryExpression[125,131] prefix operator="void"
                  argument: Literal[130,131] value=0 raw="0"
                alternate: MemberExpression[136,147]
                  object: Identifier[136,141] name="value"
                  property: Identifier[142,147] name="label"
  body[1]: VariableDeclaration[153,281] kind="var"
    declarations: VariableDeclarator[157,280]
      id: Identifier[157,165] name="callKind"
      init: FunctionExpression[168,280]
        params: Identifier[178,188] name="categories"
        body: BlockStatement[190,280]
          body[0]: VariableDeclaration[193,203] kind="var"
            declarations: VariableDeclarator[197,202]
              id: Identifier[197,202] name="value"
          body[1]: ReturnStatement[205,278]
            argument: UnaryExpression[212,277] prefix operator="typeof"
              argument: ConditionalExpression[220,276]
                test: BinaryExpression[220,251] operator="=="
                  left: AssignmentExpression[221,242] operator="="
                    left: Identifier[221,226] name="value"
                    right: MemberExpression[229,242] computed
                      object: Identifier[229,239] name="categories"
                      property: Literal[240,241] value=0 raw="0"
                  right: Literal[247,251] raw="null"
                consequent: UnaryExpression[254,260] prefix operator="void"
                  argument: Literal[259,260] value=0 raw="0"
                alternate: CallExpression[263,276]
                  callee: MemberExpression[263,274]
                    object: Identifier[263,268] name="value"
                    property: Identifier[269,274] name="label"
  body[2]: VariableDeclaration[282,408] kind="var"
    declarations: VariableDeclarator[286,407]
      id: Identifier[286,294] name="keptKind"
      init: FunctionExpression[297,407]
        params: Identifier[307,317] name="categories"
        body: BlockStatement[319,407]
          body[0]: VariableDeclaration[322,332] kind="var"
            declarations: VariableDeclarator[326,331]
              id: Identifier[326,331] name="value"
          body[1]: ReturnStatement[334,405]
            argument: UnaryExpression[341,404] prefix operator="typeof"
              argument: ConditionalExpression[349,403]
                test: BinaryExpression[349,380] operator="!="
                  left: AssignmentExpression[350,371] operator="="
                    left: Identifier[350,355] name="value"
                    right: MemberExpression[358,371] computed
                      object: Identifier[358,368] name="categories"
                      property: Literal[369,370] value=0 raw="0"
                  right: Literal[376,380] raw="null"
                consequent: MemberExpression[383,394]
                  object: Identifier[383,388] name="value"
                  property: Identifier[389,394] name="label"
                alternate: UnaryExpression[397,403] prefix operator="void"
                  argument: Literal[402,403] value=0 raw="0"
  body[3]: ExpressionStatement[409,484]
    expression: CallExpression[409,483]
      callee: MemberExpression[409,420]
        object: Identifier[409,416] name="console"
        property: Identifier[417,420] name="log"
      arguments[0]: CallExpression[421,448]
        callee: Identifier[421,430] name="labelKind"
        arguments: ArrayExpression[431,447]
          elements: ObjectExpression[432,446]
            properties: Property[434,444] kind="init"
              key: Identifier[434,439] name="label"
              value: Literal[441,444] value="x" raw="\"x\""
      arguments[1]: CallExpression[450,463]
        callee: Identifier[450,459] name="labelKind"
        arguments: ArrayExpression[460,462]
      arguments[2]: CallExpression[465,482]
        callee: Identifier[465,474] name="labelKind"
        arguments: ArrayExpression[475,481]
          elements: Literal[476,480] raw="null"
  body[4]: ExpressionStatement[485,582]
    expression: CallExpression[485,581]
      callee: MemberExpression[485,496]
        object: Identifier[485,492] name="console"
        property: Identifier[493,496] name="log"
      arguments[0]: CallExpression[499,564]
        callee: Identifier[499,507] name="callKind"
        arguments: ArrayExpression[508,563]
          elements: ObjectExpression[512,560]
            properties: Property[517,556] kind="init"
              key: Identifier[517,522] name="label"
              value: FunctionExpression[524,556]
                body: BlockStatement[536,556]
                  body: ReturnStatement[542,551]
                    argument: Literal[549,550] value=1 raw="1"
      arguments[1]: CallExpression[567,579]
        callee: Identifier[567,575] name="callKind"
        arguments: ArrayExpression[576,578]
  body[5]: ExpressionStatement[583,637]
    expression: CallExpression[583,636]
      callee: MemberExpression[583,594]
        object: Identifier[583,590] name="console"
        property: Identifier[591,594] name="log"
      arguments[0]: CallExpression[595,621]
        callee: Identifier[595,603] name="keptKind"
        arguments: ArrayExpression[604,620]
          elements: ObjectExpression[605,619]
            properties: Property[607,617] kind="init"
              key: Identifier[607,612] name="label"
              value: Literal[614,617] value="x" raw="\"x\""
      arguments[1]: CallExpression[623,635]
        callee: Identifier[623,631] name="keptKind"
        arguments: ArrayExpression[632,634]
```

## prints {"mode":"beautify"}: code

```
var labelKind = function (categories) {
  var value;
  return typeof (
    (value = categories[0]) === null || value === void 0 ? void 0 : value.label
  );
};
var callKind = function (categories) {
  var value;
  return typeof ((value = categories[0]) == null ? void 0 : value.label());
};
var keptKind = function (categories) {
  var value;
  return typeof ((value = categories[0]) != null ? value.label : void 0);
};
console.log(labelKind([{ label: "x" }]), labelKind([]), labelKind([null]));
console.log(
  callKind(
    [
      {
        label: function () {
          return 1;
        },
      }
    ]
  ),
  callKind([])
);
console.log(keptKind([{ label: "x" }]), keptKind([]));
```

## prints {"mode":"minify"}: code

```
var labelKind=function(categories){var value;return typeof((value=categories[0])===null||value===void 0?void 0:value.label)};var callKind=function(categories){var value;return typeof((value=categories[0])==null?void 0:value.label())};var keptKind=function(categories){var value;return typeof((value=categories[0])!=null?value.label:void 0)};console.log(labelKind([{label:"x"}]),labelKind([]),labelKind([null]));console.log(callKind([{label:function(){return 1}}]),callKind([]));console.log(keptKind([{label:"x"}]),keptKind([]));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var labelKind=function(categories){return typeof categories[0]?.label},callKind=function(categories){return typeof categories[0]?.label()},keptKind=function(categories){return typeof categories[0]?.label};console.log(labelKind([{label:`x`}]),labelKind([]),labelKind([null])),console.log(callKind([{label:function(){return 1}}]),callKind([])),console.log(keptKind([{label:`x`}]),keptKind([]));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
var labelKind=function(l){return typeof l[0]?.label},callKind=function(l){return typeof l[0]?.label()},keptKind=function(l){return typeof l[0]?.label};console.log(labelKind([{label:`x`}]),labelKind([]),labelKind([null])),console.log(callKind([{label:function(){return 1}}]),callKind([])),console.log(keptKind([{label:`x`}]),keptKind([]));
```

## prints {"mode":"copy"}: code

```
var labelKind = function (categories) {
	var value;
	return typeof ((value = categories[0]) === null || value === void 0
		? void 0
		: value.label);
};
var callKind = function (categories) {
	var value;
	return typeof ((value = categories[0]) == null ? void 0 : value.label());
};
var keptKind = function (categories) {
	var value;
	return typeof ((value = categories[0]) != null ? value.label : void 0);
};
console.log(labelKind([{ label: "x" }]), labelKind([]), labelKind([null]));
console.log(
	callKind([
		{
			label: function () {
				return 1;
			}
		}
	]),
	callKind([])
);
console.log(keptKind([{ label: "x" }]), keptKind([]));

```
