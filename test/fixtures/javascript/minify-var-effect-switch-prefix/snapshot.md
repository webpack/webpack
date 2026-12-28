## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,32] ([32,33] )[33,34] {[35,36] name[38,44] .[44,45] name[45,49] ([49,50] string[50,58|51,57]="effect" )[58,59] ;[59,60] return[62,68] num[69,70] ;[70,71] }[72,73] var[74,77] name[78,82] =[83,84] {[85,86] name[87,94] :[94,95] function[96,104] ([105,106] )[106,107] {[108,109] name[110,116] .[116,117] name[117,121] ([121,122] string[122,128|123,127]="left" )[128,129] ;[129,130] return[131,137] num[138,139] ;[139,140] }[141,142] }[143,144] ;[144,145] var[146,149] name[150,155] =[156,157] {[158,159] name[160,167] :[167,168] function[169,177] ([178,179] )[179,180] {[181,182] name[183,189] .[189,190] name[190,194] ([194,195] string[195,202|196,201]="right" )[202,203] ;[203,204] return[205,211] num[212,213] ;[213,214] }[215,216] }[217,218] ;[218,219] function[220,228] name[229,234] ([234,235] )[235,236] {[237,238] var[240,243] name[244,250] =[251,252] name[253,259] ([259,260] )[260,261] ,[261,262] name[263,266] =[267,268] name[269,273] +/-[274,275] name[276,281] ;[281,282] var[284,287] name[288,295] =[296,297] name[298,301] /[302,303] num[304,305] ,[305,306] name[307,310] =[311,312] string[313,318|314,317]="Bar" +/-[319,320] name[321,328] ;[328,329] switch[331,337] ([338,339] name[339,342] )[342,343] {[344,345] case[346,350] num[351,352] :[352,353] return[354,360] name[361,368] ;[368,369] }[370,371] return[373,379] string[380,387|381,386]="first" ;[387,388] }[389,390] function[391,399] name[400,406] ([406,407] )[407,408] {[409,410] var[412,415] name[416,419] =[420,421] name[422,426] +/-[427,428] name[429,434] ,[434,435] name[436,442] =[443,444] name[445,451] ([451,452] )[452,453] ;[453,454] var[456,459] name[460,467] =[468,469] name[470,473] /[474,475] num[476,477] ,[477,478] name[479,482] =[483,484] string[485,490|486,489]="Bar" +/-[491,492] name[493,500] ;[500,501] switch[503,509] ([510,511] name[511,514] )[514,515] {[516,517] case[518,522] num[523,524] :[524,525] return[526,532] name[533,540] ;[540,541] }[542,543] return[545,551] string[552,560|553,559]="second" ;[560,561] }[562,563] name[564,571] .[571,572] name[572,575] ([575,576] name[576,581] ([581,582] )[582,583] ,[583,584] name[585,591] .[591,592] name[592,596] ([596,597] string[597,600|598,599]="," )[600,601] )[601,602] ;[602,603] name[604,610] =[611,612] [[613,614] ][614,615] ;[615,616] name[617,624] .[624,625] name[625,628] ([628,629] name[629,635] ([635,636] )[636,637] ,[637,638] name[639,645] .[645,646] name[646,650] ([650,651] string[651,654|652,653]="," )[654,655] )[655,656] ;[656,657] end=658
```

## parses: tree

```
Program[0,658] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,73]
    id: Identifier[26,32] name="effect"
    body: BlockStatement[35,73]
      body[0]: ExpressionStatement[38,60]
        expression: CallExpression[38,59]
          callee: MemberExpression[38,49]
            object: Identifier[38,44] name="events"
            property: Identifier[45,49] name="push"
          arguments: Literal[50,58] value="effect" raw="\"effect\""
      body[1]: ReturnStatement[62,71]
        argument: Literal[69,70] value=0 raw="0"
  body[2]: VariableDeclaration[74,145] kind="var"
    declarations: VariableDeclarator[78,144]
      id: Identifier[78,82] name="left"
      init: ObjectExpression[85,144]
        properties: Property[87,142] kind="init"
          key: Identifier[87,94] name="valueOf"
          value: FunctionExpression[96,142]
            body: BlockStatement[108,142]
              body[0]: ExpressionStatement[110,130]
                expression: CallExpression[110,129]
                  callee: MemberExpression[110,121]
                    object: Identifier[110,116] name="events"
                    property: Identifier[117,121] name="push"
                  arguments: Literal[122,128] value="left" raw="\"left\""
              body[1]: ReturnStatement[131,140]
                argument: Literal[138,139] value=8 raw="8"
  body[3]: VariableDeclaration[146,219] kind="var"
    declarations: VariableDeclarator[150,218]
      id: Identifier[150,155] name="right"
      init: ObjectExpression[158,218]
        properties: Property[160,216] kind="init"
          key: Identifier[160,167] name="valueOf"
          value: FunctionExpression[169,216]
            body: BlockStatement[181,216]
              body[0]: ExpressionStatement[183,204]
                expression: CallExpression[183,203]
                  callee: MemberExpression[183,194]
                    object: Identifier[183,189] name="events"
                    property: Identifier[190,194] name="push"
                  arguments: Literal[195,202] value="right" raw="\"right\""
              body[1]: ReturnStatement[205,214]
                argument: Literal[212,213] value=4 raw="4"
  body[4]: FunctionDeclaration[220,390]
    id: Identifier[229,234] name="first"
    body: BlockStatement[237,390]
      body[0]: VariableDeclaration[240,282] kind="var"
        declarations[0]: VariableDeclarator[244,261]
          id: Identifier[244,250] name="unused"
          init: CallExpression[253,261]
            callee: Identifier[253,259] name="effect"
        declarations[1]: VariableDeclarator[263,281]
          id: Identifier[263,266] name="sum"
          init: BinaryExpression[269,281] operator="+"
            left: Identifier[269,273] name="left"
            right: Identifier[276,281] name="right"
      body[1]: VariableDeclaration[284,329] kind="var"
        declarations[0]: VariableDeclarator[288,305]
          id: Identifier[288,295] name="divided"
          init: BinaryExpression[298,305] operator="/"
            left: Identifier[298,301] name="sum"
            right: Literal[304,305] value=4 raw="4"
        declarations[1]: VariableDeclarator[307,328]
          id: Identifier[307,310] name="key"
          init: BinaryExpression[313,328] operator="+"
            left: Literal[313,318] value="Bar" raw="\"Bar\""
            right: Identifier[321,328] name="divided"
      body[2]: SwitchStatement[331,371]
        discriminant: Identifier[339,342] name="key"
        cases: SwitchCase[346,369]
          test: Literal[351,352] value=0 raw="0"
          consequent: ReturnStatement[354,369]
            argument: Identifier[361,368] name="missing"
      body[3]: ReturnStatement[373,388]
        argument: Literal[380,387] value="first" raw="\"first\""
  body[5]: FunctionDeclaration[391,563]
    id: Identifier[400,406] name="second"
    body: BlockStatement[409,563]
      body[0]: VariableDeclaration[412,454] kind="var"
        declarations[0]: VariableDeclarator[416,434]
          id: Identifier[416,419] name="sum"
          init: BinaryExpression[422,434] operator="+"
            left: Identifier[422,426] name="left"
            right: Identifier[429,434] name="right"
        declarations[1]: VariableDeclarator[436,453]
          id: Identifier[436,442] name="unused"
          init: CallExpression[445,453]
            callee: Identifier[445,451] name="effect"
      body[1]: VariableDeclaration[456,501] kind="var"
        declarations[0]: VariableDeclarator[460,477]
          id: Identifier[460,467] name="divided"
          init: BinaryExpression[470,477] operator="/"
            left: Identifier[470,473] name="sum"
            right: Literal[476,477] value=4 raw="4"
        declarations[1]: VariableDeclarator[479,500]
          id: Identifier[479,482] name="key"
          init: BinaryExpression[485,500] operator="+"
            left: Literal[485,490] value="Bar" raw="\"Bar\""
            right: Identifier[493,500] name="divided"
      body[2]: SwitchStatement[503,543]
        discriminant: Identifier[511,514] name="key"
        cases: SwitchCase[518,541]
          test: Literal[523,524] value=0 raw="0"
          consequent: ReturnStatement[526,541]
            argument: Identifier[533,540] name="missing"
      body[3]: ReturnStatement[545,561]
        argument: Literal[552,560] value="second" raw="\"second\""
  body[6]: ExpressionStatement[564,603]
    expression: CallExpression[564,602]
      callee: MemberExpression[564,575]
        object: Identifier[564,571] name="console"
        property: Identifier[572,575] name="log"
      arguments[0]: CallExpression[576,583]
        callee: Identifier[576,581] name="first"
      arguments[1]: CallExpression[585,601]
        callee: MemberExpression[585,596]
          object: Identifier[585,591] name="events"
          property: Identifier[592,596] name="join"
        arguments: Literal[597,600] value="," raw="\",\""
  body[7]: ExpressionStatement[604,616]
    expression: AssignmentExpression[604,615] operator="="
      left: Identifier[604,610] name="events"
      right: ArrayExpression[613,615]
  body[8]: ExpressionStatement[617,657]
    expression: CallExpression[617,656]
      callee: MemberExpression[617,628]
        object: Identifier[617,624] name="console"
        property: Identifier[625,628] name="log"
      arguments[0]: CallExpression[629,637]
        callee: Identifier[629,635] name="second"
      arguments[1]: CallExpression[639,655]
        callee: MemberExpression[639,650]
          object: Identifier[639,645] name="events"
          property: Identifier[646,650] name="join"
        arguments: Literal[651,654] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function effect() {
  events.push("effect");
  return 0;
}
var left = {
  valueOf: function () {
    events.push("left");
    return 8;
  },
};
var right = {
  valueOf: function () {
    events.push("right");
    return 4;
  },
};
function first() {
  var unused = effect(), sum = left + right;
  var divided = sum / 4, key = "Bar" + divided;
  switch (key) {
    case 0:
    return missing;
  }
  return "first";
}
function second() {
  var sum = left + right, unused = effect();
  var divided = sum / 4, key = "Bar" + divided;
  switch (key) {
    case 0:
    return missing;
  }
  return "second";
}
console.log(first(), events.join(","));
events = [];
console.log(second(), events.join(","));
```

## prints {"mode":"minify"}: code

```
var events=[];function effect(){events.push("effect");return 0}var left={valueOf:function(){events.push("left");return 8}};var right={valueOf:function(){events.push("right");return 4}};function first(){var unused=effect(),sum=left+right;var divided=sum/4,key="Bar"+divided;switch(key){case 0:return missing}return"first"}function second(){var sum=left+right,unused=effect();var divided=sum/4,key="Bar"+divided;switch(key){case 0:return missing}return"second"}console.log(first(),events.join(","));events=[];console.log(second(),events.join(","));
```

## prints {"mode":"minify","compress":{"inline":false,"reduce_funcs":false},"mangle":false,"ecma":2020}: code

```
var events=[];function effect(){return events.push(`effect`),0}var left={valueOf:function(){return events.push(`left`),8}},right={valueOf:function(){return events.push(`right`),4}};function first(){if(effect(),`Bar`+(left+right)/4===0)return missing;return`first`}function second(){var sum=left+right;if(effect(),`Bar`+sum/4===0)return missing;return`second`}console.log(first(),events.join(`,`)),events=[],console.log(second(),events.join(`,`));
```

## prints {"mode":"minify","compress":{"inline":false,"reduce_funcs":false},"mangle":true,"ecma":2020}: code

```
var events=[];function effect(){return events.push(`effect`),0}var left={valueOf:function(){return events.push(`left`),8}},right={valueOf:function(){return events.push(`right`),4}};function first(){if(effect(),`Bar`+(left+right)/4===0)return missing;return`first`}function second(){var e=left+right;if(effect(),`Bar`+e/4===0)return missing;return`second`}console.log(first(),events.join(`,`)),events=[],console.log(second(),events.join(`,`));
```

## prints {"mode":"copy"}: code

```
var events = [];
function effect() {
	events.push("effect");
	return 0;
}
var left = { valueOf: function () { events.push("left"); return 8; } };
var right = { valueOf: function () { events.push("right"); return 4; } };
function first() {
	var unused = effect(), sum = left + right;
	var divided = sum / 4, key = "Bar" + divided;
	switch (key) { case 0: return missing; }
	return "first";
}
function second() {
	var sum = left + right, unused = effect();
	var divided = sum / 4, key = "Bar" + divided;
	switch (key) { case 0: return missing; }
	return "second";
}
console.log(first(), events.join(","));
events = [];
console.log(second(), events.join(","));

```
