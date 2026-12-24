## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,35] )[35,36] {[37,38] name[40,48] ([48,49] )[49,50] ;[50,51] }[52,53] function[54,62] name[63,69] ([69,70] name[70,75] )[75,76] {[77,78] const[80,85] name[86,92] =[93,94] name[95,100] ,[100,101] name[104,110] =[111,112] {[113,114] name[115,121] }[122,123] ;[123,124] name[126,129] ([129,130] ([130,131] )[131,132] =>[133,135] {[136,137] name[140,145] =[146,147] string[148,155|149,154]="after" ;[155,156] }[158,159] )[159,160] ;[160,161] name[163,166] .[166,167] name[167,171] ([171,172] name[172,177] )[177,178] ;[178,179] return[181,187] name[188,194] ;[194,195] }[196,197] function[198,206] name[207,214] ([214,215] name[215,220] )[220,221] {[222,223] var[225,228] name[229,235] =[236,237] name[238,243] ;[243,244] name[246,249] name[250,254] =[255,256] [[257,258] name[258,264] ][264,265] ;[265,266] name[268,273] ++/--[273,275] ,[275,276] name[277,280] .[280,281] name[281,285] ([285,286] name[286,290] .[290,291] name[291,295] ([295,296] )[296,297] )[297,298] ;[298,299] return[301,307] name[308,313] ;[313,314] }[315,316] function[317,325] name[326,332] ([332,333] name[333,337] )[337,338] {[339,340] var[342,345] name[346,350] =[351,352] name[353,357] +/-[358,359] string[360,362|361,361]="" ,[362,363] name[366,372] =[373,374] {[375,376] name[377,381] }[382,383] ;[383,384] name[386,390] .[390,391] name[391,395] ([395,396] string[396,403|397,402]="later" )[403,404] ;[404,405] return[407,413] name[414,420] ;[420,421] }[422,423] function[424,432] name[433,439] ([439,440] name[440,445] )[445,446] {[447,448] const[450,455] name[456,462] =[463,464] name[465,470] ,[470,471] name[474,480] =[481,482] {[483,484] name[485,491] }[492,493] ;[493,494] name[496,499] name[500,504] ;[504,505] name[507,510] ([510,511] ([511,512] )[512,513] =>[514,516] {[517,518] name[521,526] =[527,528] string[529,537|530,536]="nested" ;[537,538] }[540,541] )[541,542] ,[542,543] ([546,547] name[547,551] =[552,553] name[554,560] )[560,561] ;[561,562] name[564,567] .[567,568] name[568,572] ([572,573] name[573,578] )[578,579] ;[579,580] return[582,588] name[589,593] ;[593,594] }[595,596] name[597,604] .[604,605] name[605,608] ([608,609] name[611,617] ([617,618] string[618,626|619,625]="copied" )[626,627] .[627,628] name[628,634] ,[634,635] name[637,644] ([644,645] num[645,646] )[646,647] ,[647,648] name[650,656] ([656,657] [[657,658] string[658,666|659,665]="joined" ][666,667] )[667,668] .[668,669] name[669,673] ,[673,674] name[676,682] ([682,683] string[683,690|684,689]="first" )[690,691] .[691,692] name[692,698] ,[698,699] name[701,704] .[704,705] name[705,709] ([709,710] )[710,711] )[712,713] ;[713,714] end=715
```

## parses: tree

```
Program[0,715] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,53]
    id: Identifier[23,26] name="run"
    params: Identifier[27,35] name="callback"
    body: BlockStatement[37,53]
      body: ExpressionStatement[40,51]
        expression: CallExpression[40,50]
          callee: Identifier[40,48] name="callback"
  body[2]: FunctionDeclaration[54,197]
    id: Identifier[63,69] name="copied"
    params: Identifier[70,75] name="value"
    body: BlockStatement[77,197]
      body[0]: VariableDeclaration[80,124] kind="const"
        declarations[0]: VariableDeclarator[86,100]
          id: Identifier[86,92] name="before"
          init: Identifier[95,100] name="value"
        declarations[1]: VariableDeclarator[104,123]
          id: Identifier[104,110] name="record"
          init: ObjectExpression[113,123]
            properties: Property[115,121] shorthand kind="init"
              key: Identifier[115,121] name="before"
              value: Identifier[115,121] name="before"
      body[1]: ExpressionStatement[126,161]
        expression: CallExpression[126,160]
          callee: Identifier[126,129] name="run"
          arguments: ArrowFunctionExpression[130,159]
            body: BlockStatement[136,159]
              body: ExpressionStatement[140,156]
                expression: AssignmentExpression[140,155] operator="="
                  left: Identifier[140,145] name="value"
                  right: Literal[148,155] value="after" raw="\"after\""
      body[2]: ExpressionStatement[163,179]
        expression: CallExpression[163,178]
          callee: MemberExpression[163,171]
            object: Identifier[163,166] name="log"
            property: Identifier[167,171] name="push"
          arguments: Identifier[172,177] name="value"
      body[3]: ReturnStatement[181,195]
        argument: Identifier[188,194] name="record"
  body[3]: FunctionDeclaration[198,316]
    id: Identifier[207,214] name="counted"
    params: Identifier[215,220] name="value"
    body: BlockStatement[222,316]
      body[0]: VariableDeclaration[225,244] kind="var"
        declarations: VariableDeclarator[229,243]
          id: Identifier[229,235] name="before"
          init: Identifier[238,243] name="value"
      body[1]: VariableDeclaration[246,266] kind="let"
        declarations: VariableDeclarator[250,265]
          id: Identifier[250,254] name="list"
          init: ArrayExpression[257,265]
            elements: Identifier[258,264] name="before"
      body[2]: ExpressionStatement[268,299]
        expression: SequenceExpression[268,298]
          expressions[0]: UpdateExpression[268,275] operator="++"
            argument: Identifier[268,273] name="value"
          expressions[1]: CallExpression[277,298]
            callee: MemberExpression[277,285]
              object: Identifier[277,280] name="log"
              property: Identifier[281,285] name="push"
            arguments: CallExpression[286,297]
              callee: MemberExpression[286,295]
                object: Identifier[286,290] name="list"
                property: Identifier[291,295] name="join"
      body[3]: ReturnStatement[301,314]
        argument: Identifier[308,313] name="value"
  body[4]: FunctionDeclaration[317,423]
    id: Identifier[326,332] name="joined"
    params: Identifier[333,337] name="list"
    body: BlockStatement[339,423]
      body[0]: VariableDeclaration[342,384] kind="var"
        declarations[0]: VariableDeclarator[346,362]
          id: Identifier[346,350] name="text"
          init: BinaryExpression[353,362] operator="+"
            left: Identifier[353,357] name="list"
            right: Literal[360,362] raw="\"\""
        declarations[1]: VariableDeclarator[366,383]
          id: Identifier[366,372] name="record"
          init: ObjectExpression[375,383]
            properties: Property[377,381] shorthand kind="init"
              key: Identifier[377,381] name="text"
              value: Identifier[377,381] name="text"
      body[1]: ExpressionStatement[386,405]
        expression: CallExpression[386,404]
          callee: MemberExpression[386,395]
            object: Identifier[386,390] name="list"
            property: Identifier[391,395] name="push"
          arguments: Literal[396,403] value="later" raw="\"later\""
      body[2]: ReturnStatement[407,421]
        argument: Identifier[414,420] name="record"
  body[5]: FunctionDeclaration[424,596]
    id: Identifier[433,439] name="nested"
    params: Identifier[440,445] name="value"
    body: BlockStatement[447,596]
      body[0]: VariableDeclaration[450,494] kind="const"
        declarations[0]: VariableDeclarator[456,470]
          id: Identifier[456,462] name="before"
          init: Identifier[465,470] name="value"
        declarations[1]: VariableDeclarator[474,493]
          id: Identifier[474,480] name="record"
          init: ObjectExpression[483,493]
            properties: Property[485,491] shorthand kind="init"
              key: Identifier[485,491] name="before"
              value: Identifier[485,491] name="before"
      body[1]: VariableDeclaration[496,505] kind="let"
        declarations: VariableDeclarator[500,504]
          id: Identifier[500,504] name="made"
      body[2]: ExpressionStatement[507,562]
        expression: SequenceExpression[507,561]
          expressions[0]: CallExpression[507,542]
            callee: Identifier[507,510] name="run"
            arguments: ArrowFunctionExpression[511,541]
              body: BlockStatement[517,541]
                body: ExpressionStatement[521,538]
                  expression: AssignmentExpression[521,537] operator="="
                    left: Identifier[521,526] name="value"
                    right: Literal[529,537] value="nested" raw="\"nested\""
          expressions[1]: AssignmentExpression[547,560] operator="="
            left: Identifier[547,551] name="made"
            right: Identifier[554,560] name="record"
      body[3]: ExpressionStatement[564,580]
        expression: CallExpression[564,579]
          callee: MemberExpression[564,572]
            object: Identifier[564,567] name="log"
            property: Identifier[568,572] name="push"
          arguments: Identifier[573,578] name="value"
      body[4]: ReturnStatement[582,594]
        argument: Identifier[589,593] name="made"
  body[6]: ExpressionStatement[597,714]
    expression: CallExpression[597,713]
      callee: MemberExpression[597,608]
        object: Identifier[597,604] name="console"
        property: Identifier[605,608] name="log"
      arguments[0]: MemberExpression[611,634]
        object: CallExpression[611,627]
          callee: Identifier[611,617] name="copied"
          arguments: Literal[618,626] value="copied" raw="\"copied\""
        property: Identifier[628,634] name="before"
      arguments[1]: CallExpression[637,647]
        callee: Identifier[637,644] name="counted"
        arguments: Literal[645,646] value=1 raw="1"
      arguments[2]: MemberExpression[650,673]
        object: CallExpression[650,668]
          callee: Identifier[650,656] name="joined"
          arguments: ArrayExpression[657,667]
            elements: Literal[658,666] value="joined" raw="\"joined\""
        property: Identifier[669,673] name="text"
      arguments[3]: MemberExpression[676,698]
        object: CallExpression[676,691]
          callee: Identifier[676,682] name="nested"
          arguments: Literal[683,690] value="first" raw="\"first\""
        property: Identifier[692,698] name="before"
      arguments[4]: CallExpression[701,711]
        callee: MemberExpression[701,709]
          object: Identifier[701,704] name="log"
          property: Identifier[705,709] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(callback) {
  callback();
}
function copied(value) {
  const before = value, record = { before: before };
  run(() => {
    value = "after";
  });
  log.push(value);
  return record;
}
function counted(value) {
  var before = value;
  let list = [before];
  value++, log.push(list.join());
  return value;
}
function joined(list) {
  var text = list + "", record = { text: text };
  list.push("later");
  return record;
}
function nested(value) {
  const before = value, record = { before: before };
  let made;
  run(() => {
    value = "nested";
  }),
  made = record;
  log.push(value);
  return made;
}
console.log(
  copied("copied").before,
  counted(1),
  joined(["joined"]).text,
  nested("first").before,
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function run(callback){callback()}function copied(value){const before=value,record={before:before};run(()=>{value="after"});log.push(value);return record}function counted(value){var before=value;let list=[before];value++,log.push(list.join());return value}function joined(list){var text=list+"",record={text:text};list.push("later");return record}function nested(value){const before=value,record={before:before};let made;run(()=>{value="nested"}),made=record;log.push(value);return made}console.log(copied("copied").before,counted(1),joined(["joined"]).text,nested("first").before,log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function run(e){e()}function copied(e){let o={before:e};return run(()=>{e="after"}),log.push(e),o}function counted(e){let o=[e];return e++,log.push(o.join()),e}function joined(e){var o={text:e+""};return e.push("later"),o}function nested(e){let o={before:e},r;return run(()=>{e="nested"}),r=o,log.push(e),r}console.log(copied("copied").before,counted(1),joined(["joined"]).text,nested("first").before,log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function run(callback){callback()}console.log(function(value){let record={before:value};return run(()=>{value="after"}),log.push(value),record}("copied").before,function(){let list=[1];return log.push(list.join()),2}(),function(list){var record={text:list+""};return list.push("later"),record}(["joined"]).text,function(value){let record={before:value},made;return run(()=>{value="nested"}),made=record,log.push(value),made}("first").before,log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(callback) {
	callback();
}
function copied(value) {
	const before = value,
		record = { before };
	run(() => {
		value = "after";
	});
	log.push(value);
	return record;
}
function counted(value) {
	var before = value;
	let list = [before];
	value++, log.push(list.join());
	return value;
}
function joined(list) {
	var text = list + "",
		record = { text };
	list.push("later");
	return record;
}
function nested(value) {
	const before = value,
		record = { before };
	let made;
	run(() => {
		value = "nested";
	}),
		(made = record);
	log.push(value);
	return made;
}
console.log(
	copied("copied").before,
	counted(1),
	joined(["joined"]).text,
	nested("first").before,
	log.join()
);

```
