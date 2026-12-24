## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,35] )[35,36] {[37,38] name[40,43] .[43,44] name[44,48] ([48,49] string[49,54|50,53]="run" )[54,55] ;[55,56] return[58,64] name[65,73] ([73,74] )[74,75] ;[75,76] }[77,78] function[79,87] name[88,96] ([96,97] name[97,102] )[102,103] {[104,105] var[107,110] name[111,115] =[116,117] {[118,119] name[120,125] :[125,126] name[127,132] }[133,134] ;[134,135] return[137,143] ([144,145] name[148,151] ([151,152] function[152,160] ([161,162] )[162,163] {[164,165] name[169,173] =[174,175] string[176,185|177,184]="written" ;[185,186] }[189,190] )[190,191] ,[191,192] name[195,199] )[201,202] ;[202,203] }[204,205] function[206,214] name[215,221] ([221,222] name[222,227] )[227,228] {[229,230] var[232,235] name[236,240] =[241,242] [[243,244] name[244,249] ][249,250] ;[250,251] name[253,256] ([256,257] ([257,258] )[258,259] =>[260,262] {[263,264] name[267,271] =[272,273] string[274,282|275,281]="passed" ;[282,283] }[285,286] )[286,287] ,[287,288] name[291,294] .[294,295] name[295,299] ([299,300] name[300,304] )[304,305] ;[305,306] }[307,308] function[309,317] name[318,324] ([324,325] name[325,330] )[330,331] {[332,333] var[335,338] name[339,343] =[344,345] [[346,347] name[347,352] ][352,353] ;[353,354] if[356,358] ([359,360] ([363,364] name[364,367] ([367,368] ([368,369] )[369,370] =>[371,373] {[374,375] name[379,383] =[384,385] null[386,390] ;[390,391] }[394,395] )[395,396] ,[396,397] name[400,404] )[404,405] )[407,408] name[411,414] .[414,415] name[415,419] ([419,420] string[420,426|421,425]="kept" )[426,427] ;[427,428] }[429,430] function[431,439] name[440,446] ([446,447] name[447,452] )[452,453] {[454,455] var[457,460] name[461,465] =[466,467] {[468,469] name[470,475] :[475,476] name[477,482] }[483,484] ;[484,485] return[487,493] name[494,497] ([497,498] ([498,499] )[499,500] =>[501,503] {[504,505] }[505,506] )[506,507] ,[507,508] name[509,513] ;[513,514] }[515,516] name[517,523] ([523,524] num[524,525] )[525,526] ;[526,527] name[528,534] ([534,535] num[535,536] )[536,537] ;[537,538] name[539,546] .[546,547] name[547,550] ([550,551] name[551,559] ([559,560] num[560,561] )[561,562] ,[562,563] name[564,570] ([570,571] num[571,572] )[572,573] .[573,574] name[574,579] ,[579,580] name[581,584] .[584,585] name[585,589] ([589,590] )[590,591] )[591,592] ;[592,593] end=594
```

## parses: tree

```
Program[0,594] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,78]
    id: Identifier[23,26] name="run"
    params: Identifier[27,35] name="callback"
    body: BlockStatement[37,78]
      body[0]: ExpressionStatement[40,56]
        expression: CallExpression[40,55]
          callee: MemberExpression[40,48]
            object: Identifier[40,43] name="log"
            property: Identifier[44,48] name="push"
          arguments: Literal[49,54] value="run" raw="\"run\""
      body[1]: ReturnStatement[58,76]
        argument: CallExpression[65,75]
          callee: Identifier[65,73] name="callback"
  body[2]: FunctionDeclaration[79,205]
    id: Identifier[88,96] name="returned"
    params: Identifier[97,102] name="value"
    body: BlockStatement[104,205]
      body[0]: VariableDeclaration[107,135] kind="var"
        declarations: VariableDeclarator[111,134]
          id: Identifier[111,115] name="held"
          init: ObjectExpression[118,134]
            properties: Property[120,132] kind="init"
              key: Identifier[120,125] name="value"
              value: Identifier[127,132] name="value"
      body[1]: ReturnStatement[137,203]
        argument: SequenceExpression[148,199]
          expressions[0]: CallExpression[148,191]
            callee: Identifier[148,151] name="run"
            arguments: FunctionExpression[152,190]
              body: BlockStatement[164,190]
                body: ExpressionStatement[169,186]
                  expression: AssignmentExpression[169,185] operator="="
                    left: Identifier[169,173] name="held"
                    right: Literal[176,185] value="written" raw="\"written\""
          expressions[1]: Identifier[195,199] name="held"
  body[3]: FunctionDeclaration[206,308]
    id: Identifier[215,221] name="passed"
    params: Identifier[222,227] name="value"
    body: BlockStatement[229,308]
      body[0]: VariableDeclaration[232,251] kind="var"
        declarations: VariableDeclarator[236,250]
          id: Identifier[236,240] name="held"
          init: ArrayExpression[243,250]
            elements: Identifier[244,249] name="value"
      body[1]: ExpressionStatement[253,306]
        expression: SequenceExpression[253,305]
          expressions[0]: CallExpression[253,287]
            callee: Identifier[253,256] name="run"
            arguments: ArrowFunctionExpression[257,286]
              body: BlockStatement[263,286]
                body: ExpressionStatement[267,283]
                  expression: AssignmentExpression[267,282] operator="="
                    left: Identifier[267,271] name="held"
                    right: Literal[274,282] value="passed" raw="\"passed\""
          expressions[1]: CallExpression[291,305]
            callee: MemberExpression[291,299]
              object: Identifier[291,294] name="log"
              property: Identifier[295,299] name="push"
            arguments: Identifier[300,304] name="held"
  body[4]: FunctionDeclaration[309,430]
    id: Identifier[318,324] name="tested"
    params: Identifier[325,330] name="value"
    body: BlockStatement[332,430]
      body[0]: VariableDeclaration[335,354] kind="var"
        declarations: VariableDeclarator[339,353]
          id: Identifier[339,343] name="held"
          init: ArrayExpression[346,353]
            elements: Identifier[347,352] name="value"
      body[1]: IfStatement[356,428]
        test: SequenceExpression[364,404]
          expressions[0]: CallExpression[364,396]
            callee: Identifier[364,367] name="run"
            arguments: ArrowFunctionExpression[368,395]
              body: BlockStatement[374,395]
                body: ExpressionStatement[379,391]
                  expression: AssignmentExpression[379,390] operator="="
                    left: Identifier[379,383] name="held"
                    right: Literal[386,390] raw="null"
          expressions[1]: Identifier[400,404] name="held"
        consequent: ExpressionStatement[411,428]
          expression: CallExpression[411,427]
            callee: MemberExpression[411,419]
              object: Identifier[411,414] name="log"
              property: Identifier[415,419] name="push"
            arguments: Literal[420,426] value="kept" raw="\"kept\""
  body[5]: FunctionDeclaration[431,516]
    id: Identifier[440,446] name="member"
    params: Identifier[447,452] name="value"
    body: BlockStatement[454,516]
      body[0]: VariableDeclaration[457,485] kind="var"
        declarations: VariableDeclarator[461,484]
          id: Identifier[461,465] name="held"
          init: ObjectExpression[468,484]
            properties: Property[470,482] kind="init"
              key: Identifier[470,475] name="value"
              value: Identifier[477,482] name="value"
      body[1]: ReturnStatement[487,514]
        argument: SequenceExpression[494,513]
          expressions[0]: CallExpression[494,507]
            callee: Identifier[494,497] name="run"
            arguments: ArrowFunctionExpression[498,506]
              body: BlockStatement[504,506]
          expressions[1]: Identifier[509,513] name="held"
  body[6]: ExpressionStatement[517,527]
    expression: CallExpression[517,526]
      callee: Identifier[517,523] name="passed"
      arguments: Literal[524,525] value=1 raw="1"
  body[7]: ExpressionStatement[528,538]
    expression: CallExpression[528,537]
      callee: Identifier[528,534] name="tested"
      arguments: Literal[535,536] value=2 raw="2"
  body[8]: ExpressionStatement[539,593]
    expression: CallExpression[539,592]
      callee: MemberExpression[539,550]
        object: Identifier[539,546] name="console"
        property: Identifier[547,550] name="log"
      arguments[0]: CallExpression[551,562]
        callee: Identifier[551,559] name="returned"
        arguments: Literal[560,561] value=3 raw="3"
      arguments[1]: MemberExpression[564,579]
        object: CallExpression[564,573]
          callee: Identifier[564,570] name="member"
          arguments: Literal[571,572] value=4 raw="4"
        property: Identifier[574,579] name="value"
      arguments[2]: CallExpression[581,591]
        callee: MemberExpression[581,589]
          object: Identifier[581,584] name="log"
          property: Identifier[585,589] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(callback) {
  log.push("run");
  return callback();
}
function returned(value) {
  var held = { value: value };
  return run(function () {
    held = "written";
  }),
  held;
}
function passed(value) {
  var held = [value];
  run(() => {
    held = "passed";
  }),
  log.push(held);
}
function tested(value) {
  var held = [value];
  if (
    run(() => {
      held = null;
    }),
    held
  ) log.push("kept");
}
function member(value) {
  var held = { value: value };
  return run(() => {}), held;
}
passed(1);
tested(2);
console.log(returned(3), member(4).value, log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function run(callback){log.push("run");return callback()}function returned(value){var held={value:value};return run(function(){held="written"}),held}function passed(value){var held=[value];run(()=>{held="passed"}),log.push(held)}function tested(value){var held=[value];if(run(()=>{held=null}),held)log.push("kept")}function member(value){var held={value:value};return run(()=>{}),held}passed(1);tested(2);console.log(returned(3),member(4).value,log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function run(e){return log.push("run"),e()}function returned(e){var l={value:e};return run(function(){l="written"}),l}function passed(e){var l=[e];run(()=>{l="passed"}),log.push(l)}function tested(e){var l=[e];run(()=>{l=null}),l&&log.push("kept")}function member(e){return run(()=>{}),{value:e}}passed(1),tested(2),console.log(returned(3),member(4).value,log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function run(callback){return log.push("run"),callback()}var held=[1];run(()=>{held="passed"}),log.push(held),function(){var held=[2];run(()=>{held=null}),held&&log.push("kept")}(),console.log(function(){var held={value:3};return run(function(){held="written"}),held}(),(run(()=>{}),{value:4}).value,log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(callback) {
	log.push("run");
	return callback();
}
function returned(value) {
	var held = { value: value };
	return (
		run(function () {
			held = "written";
		}),
		held
	);
}
function passed(value) {
	var held = [value];
	run(() => {
		held = "passed";
	}),
		log.push(held);
}
function tested(value) {
	var held = [value];
	if (
		(run(() => {
			held = null;
		}),
		held)
	)
		log.push("kept");
}
function member(value) {
	var held = { value: value };
	return run(() => {}), held;
}
passed(1);
tested(2);
console.log(returned(3), member(4).value, log.join());

```
