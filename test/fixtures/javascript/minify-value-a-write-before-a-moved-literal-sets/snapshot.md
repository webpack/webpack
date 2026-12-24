## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,51] .[51,52] name[52,61] ([61,62] name[62,67] )[67,68] )[68,69] ;[69,70] return[72,78] name[79,84] ;[84,85] }[86,87] function[88,96] name[97,104] ([104,105] name[105,110] )[110,111] {[112,113] var[115,118] name[119,123] =[124,125] {[126,127] name[128,133] }[134,135] ,[135,136] name[139,143] =[144,145] [[146,147] name[147,151] ,[151,152] num[153,154] ][154,155] ;[155,156] return[158,164] name[165,169] ([169,170] string[170,179|171,178]="updated" )[179,180] ,[180,181] name[182,187] ++/--[187,189] ,[189,190] name[191,195] ([195,196] name[196,200] )[200,201] ,[201,202] name[203,208] ;[208,209] }[210,211] function[212,220] name[221,229] ([229,230] name[230,235] )[235,236] {[237,238] name[240,243] name[244,248] =[249,250] {[251,252] name[253,258] }[259,260] ,[260,261] name[264,268] =[269,270] {[271,272] name[273,277] }[278,279] ;[279,280] return[282,288] [[289,290] ([290,291] ([291,292] name[292,297] =[298,299] num[300,301] )[301,302] ,[302,303] name[304,308] ([308,309] name[309,313] )[313,314] )[314,315] ,[315,316] name[317,322] ][322,323] ;[323,324] }[325,326] function[327,335] name[336,342] ([342,343] name[343,348] )[348,349] {[350,351] var[353,356] name[357,361] =[362,363] name[364,369] .[369,370] name[370,373] ,[373,374] name[377,381] =[382,383] [[384,385] name[385,389] ,[389,390] num[391,392] ][392,393] ;[393,394] return[396,402] ([403,404] name[404,409] .[409,410] name[410,413] =[414,415] string[416,423|417,422]="after" )[423,424] ,[424,425] name[426,430] ([430,431] name[431,435] )[435,436] ,[436,437] name[438,443] .[443,444] name[444,447] ;[447,448] }[449,450] name[451,458] ([458,459] num[459,460] )[460,461] ;[461,462] name[463,471] ([471,472] num[472,473] )[473,474] ;[474,475] name[476,482] ([482,483] {[483,484] name[485,488] :[488,489] string[490,498|491,497]="before" }[499,500] )[500,501] ;[501,502] name[503,510] .[510,511] name[511,514] ([514,515] name[515,518] .[518,519] name[519,523] ([523,524] )[524,525] )[525,526] ;[526,527] end=528
```

## parses: tree

```
Program[0,528] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,87]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,87]
      body[0]: ExpressionStatement[38,70]
        expression: CallExpression[38,69]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: CallExpression[47,68]
            callee: MemberExpression[47,61]
              object: Identifier[47,51] name="JSON"
              property: Identifier[52,61] name="stringify"
            arguments: Identifier[62,67] name="value"
      body[1]: ReturnStatement[72,85]
        argument: Identifier[79,84] name="value"
  body[2]: FunctionDeclaration[88,211]
    id: Identifier[97,104] name="updated"
    params: Identifier[105,110] name="value"
    body: BlockStatement[112,211]
      body[0]: VariableDeclaration[115,156] kind="var"
        declarations[0]: VariableDeclarator[119,135]
          id: Identifier[119,123] name="held"
          init: ObjectExpression[126,135]
            properties: Property[128,133] shorthand kind="init"
              key: Identifier[128,133] name="value"
              value: Identifier[128,133] name="value"
        declarations[1]: VariableDeclarator[139,155]
          id: Identifier[139,143] name="list"
          init: ArrayExpression[146,155]
            elements[0]: Identifier[147,151] name="held"
            elements[1]: Literal[153,154] value=1 raw="1"
      body[1]: ReturnStatement[158,209]
        argument: SequenceExpression[165,208]
          expressions[0]: CallExpression[165,180]
            callee: Identifier[165,169] name="note"
            arguments: Literal[170,179] value="updated" raw="\"updated\""
          expressions[1]: UpdateExpression[182,189] operator="++"
            argument: Identifier[182,187] name="value"
          expressions[2]: CallExpression[191,201]
            callee: Identifier[191,195] name="note"
            arguments: Identifier[196,200] name="list"
          expressions[3]: Identifier[203,208] name="value"
  body[3]: FunctionDeclaration[212,326]
    id: Identifier[221,229] name="assigned"
    params: Identifier[230,235] name="value"
    body: BlockStatement[237,326]
      body[0]: VariableDeclaration[240,280] kind="let"
        declarations[0]: VariableDeclarator[244,260]
          id: Identifier[244,248] name="held"
          init: ObjectExpression[251,260]
            properties: Property[253,258] shorthand kind="init"
              key: Identifier[253,258] name="value"
              value: Identifier[253,258] name="value"
        declarations[1]: VariableDeclarator[264,279]
          id: Identifier[264,268] name="made"
          init: ObjectExpression[271,279]
            properties: Property[273,277] shorthand kind="init"
              key: Identifier[273,277] name="held"
              value: Identifier[273,277] name="held"
      body[1]: ReturnStatement[282,324]
        argument: ArrayExpression[289,323]
          elements[0]: SequenceExpression[291,314]
            expressions[0]: AssignmentExpression[292,301] operator="="
              left: Identifier[292,297] name="value"
              right: Literal[300,301] value=5 raw="5"
            expressions[1]: CallExpression[304,314]
              callee: Identifier[304,308] name="note"
              arguments: Identifier[309,313] name="made"
          elements[1]: Identifier[317,322] name="value"
  body[4]: FunctionDeclaration[327,450]
    id: Identifier[336,342] name="member"
    params: Identifier[343,348] name="value"
    body: BlockStatement[350,450]
      body[0]: VariableDeclaration[353,394] kind="var"
        declarations[0]: VariableDeclarator[357,373]
          id: Identifier[357,361] name="held"
          init: MemberExpression[364,373]
            object: Identifier[364,369] name="value"
            property: Identifier[370,373] name="key"
        declarations[1]: VariableDeclarator[377,393]
          id: Identifier[377,381] name="list"
          init: ArrayExpression[384,393]
            elements[0]: Identifier[385,389] name="held"
            elements[1]: Literal[391,392] value=1 raw="1"
      body[1]: ReturnStatement[396,448]
        argument: SequenceExpression[403,447]
          expressions[0]: AssignmentExpression[404,423] operator="="
            left: MemberExpression[404,413]
              object: Identifier[404,409] name="value"
              property: Identifier[410,413] name="key"
            right: Literal[416,423] value="after" raw="\"after\""
          expressions[1]: CallExpression[426,436]
            callee: Identifier[426,430] name="note"
            arguments: Identifier[431,435] name="list"
          expressions[2]: MemberExpression[438,447]
            object: Identifier[438,443] name="value"
            property: Identifier[444,447] name="key"
  body[5]: ExpressionStatement[451,462]
    expression: CallExpression[451,461]
      callee: Identifier[451,458] name="updated"
      arguments: Literal[459,460] value=1 raw="1"
  body[6]: ExpressionStatement[463,475]
    expression: CallExpression[463,474]
      callee: Identifier[463,471] name="assigned"
      arguments: Literal[472,473] value=2 raw="2"
  body[7]: ExpressionStatement[476,502]
    expression: CallExpression[476,501]
      callee: Identifier[476,482] name="member"
      arguments: ObjectExpression[483,500]
        properties: Property[485,498] kind="init"
          key: Identifier[485,488] name="key"
          value: Literal[490,498] value="before" raw="\"before\""
  body[8]: ExpressionStatement[503,527]
    expression: CallExpression[503,526]
      callee: MemberExpression[503,514]
        object: Identifier[503,510] name="console"
        property: Identifier[511,514] name="log"
      arguments: CallExpression[515,525]
        callee: MemberExpression[515,523]
          object: Identifier[515,518] name="log"
          property: Identifier[519,523] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(JSON.stringify(value));
  return value;
}
function updated(value) {
  var held = { value: value }, list = [held, 1];
  return note("updated"), value++, note(list), value;
}
function assigned(value) {
  let held = { value: value }, made = { held: held };
  return [(value = 5, note(made)), value];
}
function member(value) {
  var held = value.key, list = [held, 1];
  return value.key = "after", note(list), value.key;
}
updated(1);
assigned(2);
member({ key: "before" });
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(JSON.stringify(value));return value}function updated(value){var held={value:value},list=[held,1];return note("updated"),value++,note(list),value}function assigned(value){let held={value:value},made={held:held};return[(value=5,note(made)),value]}function member(value){var held=value.key,list=[held,1];return value.key="after",note(list),value.key}updated(1);assigned(2);member({key:"before"});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function note(e){return log.push(JSON.stringify(e)),e}function updated(e){var l={value:e};return note("updated"),e++,note([l,1]),e}function assigned(e){let l={value:e};return[(e=5,note({held:l})),e]}function member(e){var l=e.key;return e.key="after",note([l,1]),e.key}updated(1),assigned(2),member({key:"before"}),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function note(value){return log.push(JSON.stringify(value)),value}!function(value){var held={value:value};note("updated"),value++,note([held,1])}(1),function(value){let held={value:value};[(value=5,note({held:held})),value]}(2),function(value){var held=value.key;value.key="after",note([held,1]),value.key}({key:"before"}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(JSON.stringify(value));
	return value;
}
function updated(value) {
	var held = { value },
		list = [held, 1];
	return note("updated"), value++, note(list), value;
}
function assigned(value) {
	let held = { value },
		made = { held };
	return [((value = 5), note(made)), value];
}
function member(value) {
	var held = value.key,
		list = [held, 1];
	return (value.key = "after"), note(list), value.key;
}
updated(1);
assigned(2);
member({ key: "before" });
console.log(log.join());

```
