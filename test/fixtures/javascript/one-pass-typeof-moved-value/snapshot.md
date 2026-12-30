## tokenizes: tokens

```
comment[0,82|2,82|0,2]// function[83,91] name[92,93] ([93,94] name[94,95] )[95,96] {[97,98] var[100,103] name[104,105] ;[105,106] return[108,114] typeof[115,121] name[122,123] ;[123,124] }[125,126] function[127,135] name[136,137] ([137,138] name[138,139] )[139,140] {[141,142] return[144,150] typeof[151,157] name[158,159] ;[159,160] }[161,162] function[163,171] name[172,173] ([173,174] name[174,175] )[175,176] {[177,178] return[180,186] !/~[187,188] name[188,189] ;[189,190] }[191,192] function[193,201] name[202,203] ([203,204] name[204,205] )[205,206] {[207,208] return[210,216] typeof[217,223] name[224,225] ;[225,226] }[227,228] name[229,236] .[236,237] name[237,240] ([240,241] name[241,242] ([242,243] [[243,244] ][244,245] )[245,246] ,[246,247] name[248,249] ([249,250] function[250,258] ([259,260] )[260,261] {[262,263] }[263,264] )[264,265] ,[265,266] name[267,268] ([268,269] {[269,270] }[270,271] )[271,272] ,[272,273] name[274,275] ([275,276] regexp[276,279|277,278]=/x/ )[279,280] )[280,281] ;[281,282] function[283,291] name[292,298] ([298,299] name[299,300] )[300,301] {[302,303] return[305,311] typeof[312,318] name[319,320] ;[320,321] }[322,323] name[324,331] .[331,332] name[332,335] ([335,336] name[338,344] ([344,345] class[348,353] {[354,355] [[359,360] ([360,361] name[361,368] .[368,369] name[369,372] ([372,373] string[373,378|374,377]="key" )[378,379] ,[379,380] string[381,384|382,383]="k" )[384,385] ][385,386] ([386,387] )[387,388] {[389,390] }[390,391] }[394,395] )[397,398] )[399,400] ;[400,401] function[402,410] name[411,416] ([416,417] name[417,418] ,[418,419] name[420,421] )[421,422] {[423,424] var[426,429] name[430,431] =[432,433] name[434,435] ;[435,436] return[438,444] typeof[445,451] name[452,453] ;[453,454] }[455,456] name[457,464] .[464,465] name[465,468] ([468,469] name[469,474] ([474,475] [[475,476] ][476,477] )[477,478] ,[478,479] name[480,485] ([485,486] num[486,487] ,[487,488] num[489,490] )[490,491] )[491,492] ;[492,493] var[494,497] name[498,504] =[505,506] [[507,508] function[508,516] ([517,518] )[518,519] {[520,521] }[521,522] ][522,523] ;[523,524] name[525,532] .[532,533] name[533,536] ([536,537] typeof[537,543] name[544,550] [[550,551] num[551,552] ][552,553] )[553,554] ;[554,555] var[556,559] name[560,566] =[567,568] [[569,570] [[570,571] function[571,579] ([580,581] )[581,582] {[583,584] }[584,585] ][585,586] ][586,587] ;[587,588] name[589,596] .[596,597] name[597,600] ([600,601] typeof[601,607] name[608,614] [[614,615] num[615,616] ][616,617] [[617,618] num[618,619] ][619,620] )[620,621] ;[621,622] var[623,626] name[627,631] =[632,633] [[634,635] num[635,636] ,[636,637] {[638,639] name[640,641] :[641,642] num[643,644] }[645,646] ][646,647] ;[647,648] name[649,656] .[656,657] name[657,660] ([660,661] name[661,665] [[665,666] num[666,667] ][667,668] ,[668,669] typeof[670,676] name[677,681] [[681,682] num[682,683] ][683,684] )[684,685] ;[685,686] function[687,695] name[696,701] ([701,702] name[702,703] )[703,704] {[705,706] return[708,714] typeof[715,721] name[722,723] [[723,724] num[724,725] ][725,726] ;[726,727] }[728,729] name[730,737] .[737,738] name[738,741] ([741,742] name[742,747] ([747,748] [[748,749] num[749,750] ][750,751] )[751,752] ,[752,753] name[754,759] ([759,760] [[760,761] string[761,764|762,763]="s" ][764,765] )[765,766] )[766,767] ;[767,768] end=769
```

## parses: tree

```
Program[0,769] sourceType="module"
  body[0]: FunctionDeclaration[83,126]
    id: Identifier[92,93] name="f"
    params: Identifier[94,95] name="a"
    body: BlockStatement[97,126]
      body[0]: VariableDeclaration[100,106] kind="var"
        declarations: VariableDeclarator[104,105]
          id: Identifier[104,105] name="a"
      body[1]: ReturnStatement[108,124]
        argument: UnaryExpression[115,123] prefix operator="typeof"
          argument: Identifier[122,123] name="a"
  body[1]: FunctionDeclaration[127,162]
    id: Identifier[136,137] name="g"
    params: Identifier[138,139] name="a"
    body: BlockStatement[141,162]
      body: ReturnStatement[144,160]
        argument: UnaryExpression[151,159] prefix operator="typeof"
          argument: Identifier[158,159] name="a"
  body[2]: FunctionDeclaration[163,192]
    id: Identifier[172,173] name="h"
    params: Identifier[174,175] name="a"
    body: BlockStatement[177,192]
      body: ReturnStatement[180,190]
        argument: UnaryExpression[187,189] prefix operator="!"
          argument: Identifier[188,189] name="a"
  body[3]: FunctionDeclaration[193,228]
    id: Identifier[202,203] name="k"
    params: Identifier[204,205] name="a"
    body: BlockStatement[207,228]
      body: ReturnStatement[210,226]
        argument: UnaryExpression[217,225] prefix operator="typeof"
          argument: Identifier[224,225] name="a"
  body[4]: ExpressionStatement[229,282]
    expression: CallExpression[229,281]
      callee: MemberExpression[229,240]
        object: Identifier[229,236] name="console"
        property: Identifier[237,240] name="log"
      arguments[0]: CallExpression[241,246]
        callee: Identifier[241,242] name="f"
        arguments: ArrayExpression[243,245]
      arguments[1]: CallExpression[248,265]
        callee: Identifier[248,249] name="g"
        arguments: FunctionExpression[250,264]
          body: BlockStatement[262,264]
      arguments[2]: CallExpression[267,272]
        callee: Identifier[267,268] name="h"
        arguments: ObjectExpression[269,271]
      arguments[3]: CallExpression[274,280]
        callee: Identifier[274,275] name="k"
        arguments: Literal[276,279] raw="/x/"
  body[5]: FunctionDeclaration[283,323]
    id: Identifier[292,298] name="impure"
    params: Identifier[299,300] name="a"
    body: BlockStatement[302,323]
      body: ReturnStatement[305,321]
        argument: UnaryExpression[312,320] prefix operator="typeof"
          argument: Identifier[319,320] name="a"
  body[6]: ExpressionStatement[324,401]
    expression: CallExpression[324,400]
      callee: MemberExpression[324,335]
        object: Identifier[324,331] name="console"
        property: Identifier[332,335] name="log"
      arguments: CallExpression[338,398]
        callee: Identifier[338,344] name="impure"
        arguments: ClassExpression[348,395]
          body: ClassBody[354,395]
            body: MethodDefinition[359,391] computed kind="method"
              key: SequenceExpression[361,384]
                expressions[0]: CallExpression[361,379]
                  callee: MemberExpression[361,372]
                    object: Identifier[361,368] name="console"
                    property: Identifier[369,372] name="log"
                  arguments: Literal[373,378] value="key" raw="\"key\""
                expressions[1]: Literal[381,384] value="k" raw="\"k\""
              value: FunctionExpression[386,391]
                body: BlockStatement[389,391]
  body[7]: FunctionDeclaration[402,456]
    id: Identifier[411,416] name="unset"
    params[0]: Identifier[417,418] name="a"
    params[1]: Identifier[420,421] name="b"
    body: BlockStatement[423,456]
      body[0]: VariableDeclaration[426,436] kind="var"
        declarations: VariableDeclarator[430,435]
          id: Identifier[430,431] name="a"
          init: Identifier[434,435] name="b"
      body[1]: ReturnStatement[438,454]
        argument: UnaryExpression[445,453] prefix operator="typeof"
          argument: Identifier[452,453] name="a"
  body[8]: ExpressionStatement[457,493]
    expression: CallExpression[457,492]
      callee: MemberExpression[457,468]
        object: Identifier[457,464] name="console"
        property: Identifier[465,468] name="log"
      arguments[0]: CallExpression[469,478]
        callee: Identifier[469,474] name="unset"
        arguments: ArrayExpression[475,477]
      arguments[1]: CallExpression[480,491]
        callee: Identifier[480,485] name="unset"
        arguments[0]: Literal[486,487] value=1 raw="1"
        arguments[1]: Literal[489,490] value=2 raw="2"
  body[9]: VariableDeclaration[494,524] kind="var"
    declarations: VariableDeclarator[498,523]
      id: Identifier[498,504] name="listed"
      init: ArrayExpression[507,523]
        elements: FunctionExpression[508,522]
          body: BlockStatement[520,522]
  body[10]: ExpressionStatement[525,555]
    expression: CallExpression[525,554]
      callee: MemberExpression[525,536]
        object: Identifier[525,532] name="console"
        property: Identifier[533,536] name="log"
      arguments: UnaryExpression[537,553] prefix operator="typeof"
        argument: MemberExpression[544,553] computed
          object: Identifier[544,550] name="listed"
          property: Literal[551,552] value=0 raw="0"
  body[11]: VariableDeclaration[556,588] kind="var"
    declarations: VariableDeclarator[560,587]
      id: Identifier[560,566] name="nested"
      init: ArrayExpression[569,587]
        elements: ArrayExpression[570,586]
          elements: FunctionExpression[571,585]
            body: BlockStatement[583,585]
  body[12]: ExpressionStatement[589,622]
    expression: CallExpression[589,621]
      callee: MemberExpression[589,600]
        object: Identifier[589,596] name="console"
        property: Identifier[597,600] name="log"
      arguments: UnaryExpression[601,620] prefix operator="typeof"
        argument: MemberExpression[608,620] computed
          object: MemberExpression[608,617] computed
            object: Identifier[608,614] name="nested"
            property: Literal[615,616] value=0 raw="0"
          property: Literal[618,619] value=0 raw="0"
  body[13]: VariableDeclaration[623,648] kind="var"
    declarations: VariableDeclarator[627,647]
      id: Identifier[627,631] name="held"
      init: ArrayExpression[634,647]
        elements[0]: Literal[635,636] value=1 raw="1"
        elements[1]: ObjectExpression[638,646]
          properties: Property[640,644] kind="init"
            key: Identifier[640,641] name="k"
            value: Literal[643,644] value=2 raw="2"
  body[14]: ExpressionStatement[649,686]
    expression: CallExpression[649,685]
      callee: MemberExpression[649,660]
        object: Identifier[649,656] name="console"
        property: Identifier[657,660] name="log"
      arguments[0]: MemberExpression[661,668] computed
        object: Identifier[661,665] name="held"
        property: Literal[666,667] value=0 raw="0"
      arguments[1]: UnaryExpression[670,684] prefix operator="typeof"
        argument: MemberExpression[677,684] computed
          object: Identifier[677,681] name="held"
          property: Literal[682,683] value=1 raw="1"
  body[15]: FunctionDeclaration[687,729]
    id: Identifier[696,701] name="first"
    params: Identifier[702,703] name="x"
    body: BlockStatement[705,729]
      body: ReturnStatement[708,727]
        argument: UnaryExpression[715,726] prefix operator="typeof"
          argument: MemberExpression[722,726] computed
            object: Identifier[722,723] name="x"
            property: Literal[724,725] value=0 raw="0"
  body[16]: ExpressionStatement[730,768]
    expression: CallExpression[730,767]
      callee: MemberExpression[730,741]
        object: Identifier[730,737] name="console"
        property: Identifier[738,741] name="log"
      arguments[0]: CallExpression[742,752]
        callee: Identifier[742,747] name="first"
        arguments: ArrayExpression[748,751]
          elements: Literal[749,750] value=1 raw="1"
      arguments[1]: CallExpression[754,766]
        callee: Identifier[754,759] name="first"
        arguments: ArrayExpression[760,765]
          elements: Literal[761,764] value="s" raw="\"s\""
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var a;
  return typeof a;
}
function g(a) {
  return typeof a;
}
function h(a) {
  return !a;
}
function k(a) {
  return typeof a;
}
console.log(f([]), g(function () {}), h({}), k(/x/));
function impure(a) {
  return typeof a;
}
console.log(
  impure(
    class {
      [(console.log("key"), "k")]() {}
    }
  )
);
function unset(a, b) {
  var a = b;
  return typeof a;
}
console.log(unset([]), unset(1, 2));
var listed = [function () {}];
console.log(typeof listed[0]);
var nested = [[function () {}]];
console.log(typeof nested[0][0]);
var held = [1, { k: 2 }];
console.log(held[0], typeof held[1]);
function first(x) {
  return typeof x[0];
}
console.log(first([1]), first(["s"]));
```

## prints {"mode":"minify"}: code

```
function f(a){var a;return typeof a}function g(a){return typeof a}function h(a){return!a}function k(a){return typeof a}console.log(f([]),g(function(){}),h({}),k(/x/));function impure(a){return typeof a}console.log(impure(class{[(console.log("key"),"k")](){}}));function unset(a,b){var a=b;return typeof a}console.log(unset([]),unset(1,2));var listed=[function(){}];console.log(typeof listed[0]);var nested=[[function(){}]];console.log(typeof nested[0][0]);var held=[1,{k:2}];console.log(held[0],typeof held[1]);function first(x){return typeof x[0]}console.log(first([1]),first(["s"]));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("object","function",!1,"object"),console.log(typeof class{[(console.log("key"),"k")](){}});function unset(a,b){return typeof b}console.log(unset(),unset(1,2)),console.log("function"),console.log("function");var held=[1,{k:2}];console.log(held[0],typeof held[1]);function first(x){return typeof x[0]}console.log(first([1]),first(["s"]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){return typeof a}function g(a){return typeof a}function h(a){return!a}function k(a){return typeof a}console.log(f([]),g(function(){}),h({}),k(/x/));function impure(a){return typeof a}console.log(impure(class{[(console.log("key"),"k")](){}}));function unset(a,b){return typeof b}console.log(unset([]),unset(1,2));var listed=[function(){}];console.log(typeof listed[0]);var nested=[[function(){}]];console.log(typeof nested[0][0]);var held=[1,{k:2}];console.log(held[0],typeof held[1]);function first(x){return typeof x[0]}console.log(first([1]),first(["s"]));
```

## prints {"mode":"copy"}: code

```
// A `typeof` or `!` of a parameter printing as the value passed reads that value.
function f(a) {
	var a;
	return typeof a;
}
function g(a) {
	return typeof a;
}
function h(a) {
	return !a;
}
function k(a) {
	return typeof a;
}
console.log(f([]), g(function () {}), h({}), k(/x/));
function impure(a) {
	return typeof a;
}
console.log(
	impure(
		class {
			[(console.log("key"), "k")]() {}
		}
	)
);
function unset(a, b) {
	var a = b;
	return typeof a;
}
console.log(unset([]), unset(1, 2));
var listed = [function () {}];
console.log(typeof listed[0]);
var nested = [[function () {}]];
console.log(typeof nested[0][0]);
var held = [1, { k: 2 }];
console.log(held[0], typeof held[1]);
function first(x) {
	return typeof x[0];
}
console.log(first([1]), first(["s"]));

```
