## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] var[28,31] name[32,38] =[39,40] name[41,46] .[46,47] name[47,53] ;[53,54] if[56,58] ([59,60] name[60,66] )[66,67] return[68,74] name[75,81] ;[81,82] return[84,90] name[91,96] ;[96,97] }[98,99] name[101,104] name[105,110] =[111,112] num[113,114] ;[114,115] const[116,121] name[122,128] =[129,130] {[131,132] name[133,136] name[137,143] ([143,144] )[144,145] {[146,147] name[148,153] ++/--[153,155] ;[155,156] return[157,163] string[164,169|165,168]="hit" ;[169,170] }[171,172] }[173,174] ;[174,175] const[176,181] name[182,187] =[188,189] {[190,191] name[192,195] name[196,202] ([202,203] )[203,204] {[205,206] name[207,212] ++/--[212,214] ;[214,215] return[216,222] num[223,224] ;[224,225] }[226,227] }[228,229] ;[229,230] name[231,238] .[238,239] name[239,242] ([242,243] name[243,251] ([251,252] name[252,258] )[258,259] ,[259,260] name[261,269] ([269,270] name[270,275] )[275,276] ==/!=/===/!==[277,280] name[281,286] ,[286,287] name[288,293] )[293,294] ;[294,295] name[297,300] name[301,309] ;[309,310] function[311,319] name[320,328] ([328,329] name[329,334] ,[334,335] name[336,342] )[342,343] {[344,345] var[347,350] name[351,357] =[358,359] name[360,365] .[365,366] name[366,372] ;[372,373] if[375,377] ([378,379] name[379,385] )[385,386] return[387,393] name[394,400] ;[400,401] return[403,409] name[410,415] ;[415,416] }[417,418] const[419,424] name[425,433] =[434,435] {[436,437] name[439,442] name[443,449] ([449,450] )[450,451] {[452,453] name[456,464] =[465,466] name[467,475] .[475,476] name[476,485] ;[485,486] return[489,495] string[496,503|497,502]="after" ;[503,504] }[506,507] }[508,509] ;[509,510] name[511,518] .[518,519] name[519,522] ([522,523] name[523,531] ([531,532] name[532,540] ,[540,541] string[542,550|543,549]="before" )[550,551] ,[551,552] name[553,561] [[561,562] num[562,563] ][563,564] )[564,565] ;[565,566] function[568,576] name[577,586] ([586,587] name[587,592] )[592,593] {[594,595] var[597,600] name[601,607] =[608,609] name[610,615] .[615,616] name[616,622] ;[622,623] name[625,630] .[630,631] name[631,637] =[638,639] string[640,649|641,648]="changed" ;[649,650] if[652,654] ([655,656] name[656,662] )[662,663] return[664,670] name[671,677] ;[677,678] return[680,686] name[687,692] ;[692,693] }[694,695] const[696,701] name[702,709] =[710,711] {[712,713] name[714,720] :[720,721] string[722,730|723,729]="before" }[731,732] ;[732,733] name[734,741] .[741,742] name[742,745] ([745,746] name[746,755] ([755,756] name[756,763] )[763,764] ,[764,765] name[766,773] .[773,774] name[774,780] )[780,781] ;[781,782] function[784,792] name[793,801] ([801,802] name[802,807] )[807,808] {[809,810] var[812,815] name[816,822] =[823,824] name[825,830] .[830,831] name[831,837] ;[837,838] function[840,848] name[849,853] ([853,854] )[854,855] {[856,857] return[858,864] name[865,871] ;[871,872] }[873,874] if[876,878] ([879,880] name[880,886] )[886,887] return[888,894] name[895,901] ;[901,902] return[904,910] name[911,915] ;[915,916] }[917,918] const[919,924] name[925,930] =[931,932] {[933,934] name[935,941] :[941,942] num[943,944] }[945,946] ;[946,947] const[948,953] name[954,958] =[959,960] name[961,969] ([969,970] name[970,975] )[975,976] ;[976,977] name[978,983] .[983,984] name[984,990] =[991,992] string[993,1000|994,999]="later" ;[1000,1001] name[1002,1009] .[1009,1010] name[1010,1013] ([1013,1014] name[1014,1018] ([1018,1019] )[1019,1020] )[1020,1021] ;[1021,1022] end=1023
```

## parses: tree

```
Program[0,1023] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,17] name="selected"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,99]
      body[0]: VariableDeclaration[28,54] kind="var"
        declarations: VariableDeclarator[32,53]
          id: Identifier[32,38] name="result"
          init: MemberExpression[41,53]
            object: Identifier[41,46] name="value"
            property: Identifier[47,53] name="member"
      body[1]: IfStatement[56,82]
        test: Identifier[60,66] name="result"
        consequent: ReturnStatement[68,82]
          argument: Identifier[75,81] name="result"
      body[2]: ReturnStatement[84,97]
        argument: Identifier[91,96] name="value"
  body[1]: VariableDeclaration[101,115] kind="let"
    declarations: VariableDeclarator[105,114]
      id: Identifier[105,110] name="reads"
      init: Literal[113,114] value=0 raw="0"
  body[2]: VariableDeclaration[116,175] kind="const"
    declarations: VariableDeclarator[122,174]
      id: Identifier[122,128] name="truthy"
      init: ObjectExpression[131,174]
        properties: Property[133,172] kind="get"
          key: Identifier[137,143] name="member"
          value: FunctionExpression[143,172]
            body: BlockStatement[146,172]
              body[0]: ExpressionStatement[148,156]
                expression: UpdateExpression[148,155] operator="++"
                  argument: Identifier[148,153] name="reads"
              body[1]: ReturnStatement[157,170]
                argument: Literal[164,169] value="hit" raw="\"hit\""
  body[3]: VariableDeclaration[176,230] kind="const"
    declarations: VariableDeclarator[182,229]
      id: Identifier[182,187] name="falsy"
      init: ObjectExpression[190,229]
        properties: Property[192,227] kind="get"
          key: Identifier[196,202] name="member"
          value: FunctionExpression[202,227]
            body: BlockStatement[205,227]
              body[0]: ExpressionStatement[207,215]
                expression: UpdateExpression[207,214] operator="++"
                  argument: Identifier[207,212] name="reads"
              body[1]: ReturnStatement[216,225]
                argument: Literal[223,224] value=0 raw="0"
  body[4]: ExpressionStatement[231,295]
    expression: CallExpression[231,294]
      callee: MemberExpression[231,242]
        object: Identifier[231,238] name="console"
        property: Identifier[239,242] name="log"
      arguments[0]: CallExpression[243,259]
        callee: Identifier[243,251] name="selected"
        arguments: Identifier[252,258] name="truthy"
      arguments[1]: BinaryExpression[261,286] operator="==="
        left: CallExpression[261,276]
          callee: Identifier[261,269] name="selected"
          arguments: Identifier[270,275] name="falsy"
        right: Identifier[281,286] name="falsy"
      arguments[2]: Identifier[288,293] name="reads"
  body[5]: VariableDeclaration[297,310] kind="let"
    declarations: VariableDeclarator[301,309]
      id: Identifier[301,309] name="observed"
  body[6]: FunctionDeclaration[311,418]
    id: Identifier[320,328] name="shadowed"
    params[0]: Identifier[329,334] name="value"
    params[1]: Identifier[336,342] name="result"
    body: BlockStatement[344,418]
      body[0]: VariableDeclaration[347,373] kind="var"
        declarations: VariableDeclarator[351,372]
          id: Identifier[351,357] name="result"
          init: MemberExpression[360,372]
            object: Identifier[360,365] name="value"
            property: Identifier[366,372] name="member"
      body[1]: IfStatement[375,401]
        test: Identifier[379,385] name="result"
        consequent: ReturnStatement[387,401]
          argument: Identifier[394,400] name="result"
      body[2]: ReturnStatement[403,416]
        argument: Identifier[410,415] name="value"
  body[7]: VariableDeclaration[419,510] kind="const"
    declarations: VariableDeclarator[425,509]
      id: Identifier[425,433] name="aliasing"
      init: ObjectExpression[436,509]
        properties: Property[439,507] kind="get"
          key: Identifier[443,449] name="member"
          value: FunctionExpression[449,507]
            body: BlockStatement[452,507]
              body[0]: ExpressionStatement[456,486]
                expression: AssignmentExpression[456,485] operator="="
                  left: Identifier[456,464] name="observed"
                  right: MemberExpression[467,485]
                    object: Identifier[467,475] name="shadowed"
                    property: Identifier[476,485] name="arguments"
              body[1]: ReturnStatement[489,504]
                argument: Literal[496,503] value="after" raw="\"after\""
  body[8]: ExpressionStatement[511,566]
    expression: CallExpression[511,565]
      callee: MemberExpression[511,522]
        object: Identifier[511,518] name="console"
        property: Identifier[519,522] name="log"
      arguments[0]: CallExpression[523,551]
        callee: Identifier[523,531] name="shadowed"
        arguments[0]: Identifier[532,540] name="aliasing"
        arguments[1]: Literal[542,550] value="before" raw="\"before\""
      arguments[1]: MemberExpression[553,564] computed
        object: Identifier[553,561] name="observed"
        property: Literal[562,563] value=1 raw="1"
  body[9]: FunctionDeclaration[568,695]
    id: Identifier[577,586] name="separated"
    params: Identifier[587,592] name="value"
    body: BlockStatement[594,695]
      body[0]: VariableDeclaration[597,623] kind="var"
        declarations: VariableDeclarator[601,622]
          id: Identifier[601,607] name="result"
          init: MemberExpression[610,622]
            object: Identifier[610,615] name="value"
            property: Identifier[616,622] name="member"
      body[1]: ExpressionStatement[625,650]
        expression: AssignmentExpression[625,649] operator="="
          left: MemberExpression[625,637]
            object: Identifier[625,630] name="value"
            property: Identifier[631,637] name="member"
          right: Literal[640,649] value="changed" raw="\"changed\""
      body[2]: IfStatement[652,678]
        test: Identifier[656,662] name="result"
        consequent: ReturnStatement[664,678]
          argument: Identifier[671,677] name="result"
      body[3]: ReturnStatement[680,693]
        argument: Identifier[687,692] name="value"
  body[10]: VariableDeclaration[696,733] kind="const"
    declarations: VariableDeclarator[702,732]
      id: Identifier[702,709] name="changed"
      init: ObjectExpression[712,732]
        properties: Property[714,730] kind="init"
          key: Identifier[714,720] name="member"
          value: Literal[722,730] value="before" raw="\"before\""
  body[11]: ExpressionStatement[734,782]
    expression: CallExpression[734,781]
      callee: MemberExpression[734,745]
        object: Identifier[734,741] name="console"
        property: Identifier[742,745] name="log"
      arguments[0]: CallExpression[746,764]
        callee: Identifier[746,755] name="separated"
        arguments: Identifier[756,763] name="changed"
      arguments[1]: MemberExpression[766,780]
        object: Identifier[766,773] name="changed"
        property: Identifier[774,780] name="member"
  body[12]: FunctionDeclaration[784,918]
    id: Identifier[793,801] name="captured"
    params: Identifier[802,807] name="value"
    body: BlockStatement[809,918]
      body[0]: VariableDeclaration[812,838] kind="var"
        declarations: VariableDeclarator[816,837]
          id: Identifier[816,822] name="result"
          init: MemberExpression[825,837]
            object: Identifier[825,830] name="value"
            property: Identifier[831,837] name="member"
      body[1]: FunctionDeclaration[840,874]
        id: Identifier[849,853] name="read"
        body: BlockStatement[856,874]
          body: ReturnStatement[858,872]
            argument: Identifier[865,871] name="result"
      body[2]: IfStatement[876,902]
        test: Identifier[880,886] name="result"
        consequent: ReturnStatement[888,902]
          argument: Identifier[895,901] name="result"
      body[3]: ReturnStatement[904,916]
        argument: Identifier[911,915] name="read"
  body[13]: VariableDeclaration[919,947] kind="const"
    declarations: VariableDeclarator[925,946]
      id: Identifier[925,930] name="empty"
      init: ObjectExpression[933,946]
        properties: Property[935,944] kind="init"
          key: Identifier[935,941] name="member"
          value: Literal[943,944] value=0 raw="0"
  body[14]: VariableDeclaration[948,977] kind="const"
    declarations: VariableDeclarator[954,976]
      id: Identifier[954,958] name="read"
      init: CallExpression[961,976]
        callee: Identifier[961,969] name="captured"
        arguments: Identifier[970,975] name="empty"
  body[15]: ExpressionStatement[978,1001]
    expression: AssignmentExpression[978,1000] operator="="
      left: MemberExpression[978,990]
        object: Identifier[978,983] name="empty"
        property: Identifier[984,990] name="member"
      right: Literal[993,1000] value="later" raw="\"later\""
  body[16]: ExpressionStatement[1002,1022]
    expression: CallExpression[1002,1021]
      callee: MemberExpression[1002,1013]
        object: Identifier[1002,1009] name="console"
        property: Identifier[1010,1013] name="log"
      arguments: CallExpression[1014,1020]
        callee: Identifier[1014,1018] name="read"
```

## prints {"mode":"beautify"}: code

```
function selected(value) {
  var result = value.member;
  if (result) return result;
  return value;
}

let reads = 0;
const truthy = {
  get member() {
    reads++;
    return "hit";
  },
};
const falsy = {
  get member() {
    reads++;
    return 0;
  },
};
console.log(selected(truthy), selected(falsy) === falsy, reads);

let observed;
function shadowed(value, result) {
  var result = value.member;
  if (result) return result;
  return value;
}
const aliasing = {
  get member() {
    observed = shadowed.arguments;
    return "after";
  },
};
console.log(shadowed(aliasing, "before"), observed[1]);

function separated(value) {
  var result = value.member;
  value.member = "changed";
  if (result) return result;
  return value;
}
const changed = { member: "before" };
console.log(separated(changed), changed.member);

function captured(value) {
  var result = value.member;
  function read() {
    return result;
  }
  if (result) return result;
  return read;
}
const empty = { member: 0 };
const read = captured(empty);
empty.member = "later";
console.log(read());
```

## prints {"mode":"minify"}: code

```
function selected(value){var result=value.member;if(result)return result;return value}let reads=0;const truthy={get member(){reads++;return"hit"}};const falsy={get member(){reads++;return 0}};console.log(selected(truthy),selected(falsy)===falsy,reads);let observed;function shadowed(value,result){var result=value.member;if(result)return result;return value}const aliasing={get member(){observed=shadowed.arguments;return"after"}};console.log(shadowed(aliasing,"before"),observed[1]);function separated(value){var result=value.member;value.member="changed";if(result)return result;return value}const changed={member:"before"};console.log(separated(changed),changed.member);function captured(value){var result=value.member;function read(){return result}if(result)return result;return read}const empty={member:0};const read=captured(empty);empty.member="later";console.log(read());
```

## prints {"compress":{"defaults":false,"collapse_vars":true,"conditionals":true,"if_return":true,"reduce_vars":true,"unused":true},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
function selected(value){return value.member||value}let reads=0;const truthy={get member(){reads++;return"hit"}},falsy={get member(){reads++;return 0}};console.log(selected(truthy),selected(falsy)===falsy,reads);let observed;function shadowed(value,result){result=value.member;return result||value}const aliasing={get member(){observed=shadowed.arguments;return"after"}};console.log(shadowed(aliasing,"before"),observed[1]);function separated(value){var result=value.member;value.member="changed";return result||value}const changed={member:"before"};console.log(separated(changed),changed.member);function captured(value){var result=value.member;return result||function(){return result}}const empty={member:0},read=captured(empty);empty.member="later";console.log(read());
```

## prints {"mode":"copy"}: code

```
function selected(value) {
	var result = value.member;
	if (result) return result;
	return value;
}

let reads = 0;
const truthy = { get member() { reads++; return "hit"; } };
const falsy = { get member() { reads++; return 0; } };
console.log(selected(truthy), selected(falsy) === falsy, reads);

let observed;
function shadowed(value, result) {
	var result = value.member;
	if (result) return result;
	return value;
}
const aliasing = {
	get member() {
		observed = shadowed.arguments;
		return "after";
	}
};
console.log(shadowed(aliasing, "before"), observed[1]);

function separated(value) {
	var result = value.member;
	value.member = "changed";
	if (result) return result;
	return value;
}
const changed = { member: "before" };
console.log(separated(changed), changed.member);

function captured(value) {
	var result = value.member;
	function read() { return result; }
	if (result) return result;
	return read;
}
const empty = { member: 0 };
const read = captured(empty);
empty.member = "later";
console.log(read());

```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"conditionals":true,"if_return":true,"reduce_vars":true,"unused":true},"mangle":false}: code

```
function selected(value){return value.member||value}let reads=0;const truthy={get member(){reads++;return"hit"}},falsy={get member(){reads++;return 0}};console.log(selected(truthy),selected(falsy)===falsy,reads);let observed;function shadowed(value,result){result=value.member;return result||value}const aliasing={get member(){observed=shadowed.arguments;return"after"}};console.log(shadowed(aliasing,"before"),observed[1]);function separated(value){var result=value.member;value.member="changed";return result||value}const changed={member:"before"};console.log(separated(changed),changed.member);function captured(value){var result=value.member;return result||function(){return result}}const empty={member:0},read=captured(empty);empty.member="later";console.log(read());
```
