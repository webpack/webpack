## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] function[11,19] name[20,28] ([28,29] name[29,30] )[30,31] {[32,33] return[35,41] ([42,43] name[43,48] =[49,50] void[51,55] name[56,63] .[63,64] name[64,67] ([67,68] string[68,78|69,77]="assigned" ,[78,79] name[80,81] )[81,82] )[82,83] ;[83,84] }[85,86] function[87,95] name[96,105] ([105,106] name[106,107] )[107,108] {[109,110] return[112,118] ([119,120] name[120,125] =[126,127] name[128,129] )[129,130] ,[130,131] ([132,133] name[133,140] .[140,141] name[141,144] ([144,145] string[145,156|146,155]="sequenced" ,[156,157] name[158,159] )[159,160] ,[160,161] void[162,166] name[167,172] ++/--[172,174] )[174,175] ;[175,176] }[177,178] function[179,187] name[188,194] ([194,195] name[195,196] )[196,197] {[198,199] return[201,207] ([208,209] name[209,214] =[215,216] ([217,218] name[218,225] .[225,226] name[226,229] ([229,230] string[230,238|231,237]="nested" ,[238,239] name[240,241] )[241,242] ,[242,243] void[244,248] num[249,250] )[250,251] )[251,252] ;[252,253] }[254,255] comment[256,325|258,325|256,258]// function[326,334] name[335,343] ([343,344] name[344,345] )[345,346] {[347,348] return[350,356] ([357,358] name[358,363] _=[364,366] void[367,371] name[372,373] )[373,374] ;[374,375] }[376,377] name[378,385] .[385,386] name[386,389] ([389,390] name[390,398] ([398,399] num[399,400] )[400,401] ,[401,402] name[403,408] )[408,409] ;[409,410] name[411,418] .[418,419] name[419,422] ([422,423] name[423,432] ([432,433] num[433,434] )[434,435] ,[435,436] name[437,442] )[442,443] ;[443,444] name[445,452] .[452,453] name[453,456] ([456,457] name[457,463] ([463,464] num[464,465] )[465,466] ,[466,467] name[468,473] )[473,474] ;[474,475] name[476,483] .[483,484] name[484,487] ([487,488] name[488,496] ([496,497] num[497,498] )[498,499] ,[499,500] name[501,506] )[506,507] ;[507,508] comment[510,581|512,581|510,512]// ([582,583] function[583,591] ([592,593] )[593,594] {[595,596] var[598,601] name[602,607] =[608,609] string[610,617|611,616]="moved" ;[617,618] var[620,623] name[624,629] =[630,631] function[632,640] ([641,642] name[642,643] )[643,644] {[645,646] return[649,655] void[656,660] name[661,668] .[668,669] name[669,672] ([672,673] name[673,678] ,[678,679] name[680,681] )[681,682] ;[682,683] }[685,686] ;[686,687] function[689,697] name[698,704] ([704,705] )[705,706] {[707,708] var[711,714] name[715,720] =[721,722] {[723,724] name[725,730] :[730,731] num[732,733] }[734,735] ;[735,736] name[739,746] .[746,747] name[747,750] ([750,751] string[751,757|752,756]="body" ,[757,758] name[759,764] )[764,765] ;[765,766] return[769,775] void[776,780] name[781,788] .[788,789] name[789,792] ([792,793] string[793,799|794,798]="tail" ,[799,800] name[801,806] .[806,807] name[807,812] )[812,813] ;[813,814] }[816,817] name[819,826] .[826,827] name[827,830] ([830,831] name[831,836] ([836,837] num[837,838] )[838,839] ,[839,840] name[841,847] ([847,848] )[848,849] )[849,850] ;[850,851] }[852,853] )[853,854] ([854,855] )[855,856] ;[856,857] end=858
```

## parses: tree

```
Program[0,858] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="state"
  body[1]: FunctionDeclaration[11,86]
    id: Identifier[20,28] name="assigned"
    params: Identifier[29,30] name="x"
    body: BlockStatement[32,86]
      body: ReturnStatement[35,84]
        argument: AssignmentExpression[43,82] operator="="
          left: Identifier[43,48] name="state"
          right: UnaryExpression[51,82] prefix operator="void"
            argument: CallExpression[56,82]
              callee: MemberExpression[56,67]
                object: Identifier[56,63] name="console"
                property: Identifier[64,67] name="log"
              arguments[0]: Literal[68,78] value="assigned" raw="\"assigned\""
              arguments[1]: Identifier[80,81] name="x"
  body[2]: FunctionDeclaration[87,178]
    id: Identifier[96,105] name="sequenced"
    params: Identifier[106,107] name="x"
    body: BlockStatement[109,178]
      body: ReturnStatement[112,176]
        argument: SequenceExpression[119,175]
          expressions[0]: AssignmentExpression[120,129] operator="="
            left: Identifier[120,125] name="state"
            right: Identifier[128,129] name="x"
          expressions[1]: SequenceExpression[133,174]
            expressions[0]: CallExpression[133,160]
              callee: MemberExpression[133,144]
                object: Identifier[133,140] name="console"
                property: Identifier[141,144] name="log"
              arguments[0]: Literal[145,156] value="sequenced" raw="\"sequenced\""
              arguments[1]: Identifier[158,159] name="x"
            expressions[1]: UnaryExpression[162,174] prefix operator="void"
              argument: UpdateExpression[167,174] operator="++"
                argument: Identifier[167,172] name="state"
  body[3]: FunctionDeclaration[179,255]
    id: Identifier[188,194] name="nested"
    params: Identifier[195,196] name="x"
    body: BlockStatement[198,255]
      body: ReturnStatement[201,253]
        argument: AssignmentExpression[209,251] operator="="
          left: Identifier[209,214] name="state"
          right: SequenceExpression[218,250]
            expressions[0]: CallExpression[218,242]
              callee: MemberExpression[218,229]
                object: Identifier[218,225] name="console"
                property: Identifier[226,229] name="log"
              arguments[0]: Literal[230,238] value="nested" raw="\"nested\""
              arguments[1]: Identifier[240,241] name="x"
            expressions[1]: UnaryExpression[244,250] prefix operator="void"
              argument: Literal[249,250] value=0 raw="0"
  body[4]: FunctionDeclaration[326,377]
    id: Identifier[335,343] name="compound"
    params: Identifier[344,345] name="x"
    body: BlockStatement[347,377]
      body: ReturnStatement[350,375]
        argument: AssignmentExpression[358,373] operator="+="
          left: Identifier[358,363] name="state"
          right: UnaryExpression[367,373] prefix operator="void"
            argument: Identifier[372,373] name="x"
  body[5]: ExpressionStatement[378,410]
    expression: CallExpression[378,409]
      callee: MemberExpression[378,389]
        object: Identifier[378,385] name="console"
        property: Identifier[386,389] name="log"
      arguments[0]: CallExpression[390,401]
        callee: Identifier[390,398] name="assigned"
        arguments: Literal[399,400] value=1 raw="1"
      arguments[1]: Identifier[403,408] name="state"
  body[6]: ExpressionStatement[411,444]
    expression: CallExpression[411,443]
      callee: MemberExpression[411,422]
        object: Identifier[411,418] name="console"
        property: Identifier[419,422] name="log"
      arguments[0]: CallExpression[423,435]
        callee: Identifier[423,432] name="sequenced"
        arguments: Literal[433,434] value=2 raw="2"
      arguments[1]: Identifier[437,442] name="state"
  body[7]: ExpressionStatement[445,475]
    expression: CallExpression[445,474]
      callee: MemberExpression[445,456]
        object: Identifier[445,452] name="console"
        property: Identifier[453,456] name="log"
      arguments[0]: CallExpression[457,466]
        callee: Identifier[457,463] name="nested"
        arguments: Literal[464,465] value=3 raw="3"
      arguments[1]: Identifier[468,473] name="state"
  body[8]: ExpressionStatement[476,508]
    expression: CallExpression[476,507]
      callee: MemberExpression[476,487]
        object: Identifier[476,483] name="console"
        property: Identifier[484,487] name="log"
      arguments[0]: CallExpression[488,499]
        callee: Identifier[488,496] name="compound"
        arguments: Literal[497,498] value=4 raw="4"
      arguments[1]: Identifier[501,506] name="state"
  body[9]: ExpressionStatement[582,857]
    expression: CallExpression[582,856]
      callee: FunctionExpression[583,853]
        body: BlockStatement[595,853]
          body[0]: VariableDeclaration[598,618] kind="var"
            declarations: VariableDeclarator[602,617]
              id: Identifier[602,607] name="label"
              init: Literal[610,617] value="moved" raw="\"moved\""
          body[1]: VariableDeclaration[620,687] kind="var"
            declarations: VariableDeclarator[624,686]
              id: Identifier[624,629] name="write"
              init: FunctionExpression[632,686]
                params: Identifier[642,643] name="x"
                body: BlockStatement[645,686]
                  body: ReturnStatement[649,683]
                    argument: UnaryExpression[656,682] prefix operator="void"
                      argument: CallExpression[661,682]
                        callee: MemberExpression[661,672]
                          object: Identifier[661,668] name="console"
                          property: Identifier[669,672] name="log"
                        arguments[0]: Identifier[673,678] name="label"
                        arguments[1]: Identifier[680,681] name="x"
          body[2]: FunctionDeclaration[689,817]
            id: Identifier[698,704] name="shaped"
            body: BlockStatement[707,817]
              body[0]: VariableDeclaration[711,736] kind="var"
                declarations: VariableDeclarator[715,735]
                  id: Identifier[715,720] name="value"
                  init: ObjectExpression[723,735]
                    properties: Property[725,733] kind="init"
                      key: Identifier[725,730] name="count"
                      value: Literal[732,733] value=1 raw="1"
              body[1]: ExpressionStatement[739,766]
                expression: CallExpression[739,765]
                  callee: MemberExpression[739,750]
                    object: Identifier[739,746] name="console"
                    property: Identifier[747,750] name="log"
                  arguments[0]: Literal[751,757] value="body" raw="\"body\""
                  arguments[1]: Identifier[759,764] name="value"
              body[2]: ReturnStatement[769,814]
                argument: UnaryExpression[776,813] prefix operator="void"
                  argument: CallExpression[781,813]
                    callee: MemberExpression[781,792]
                      object: Identifier[781,788] name="console"
                      property: Identifier[789,792] name="log"
                    arguments[0]: Literal[793,799] value="tail" raw="\"tail\""
                    arguments[1]: MemberExpression[801,812]
                      object: Identifier[801,806] name="value"
                      property: Identifier[807,812] name="count"
          body[3]: ExpressionStatement[819,851]
            expression: CallExpression[819,850]
              callee: MemberExpression[819,830]
                object: Identifier[819,826] name="console"
                property: Identifier[827,830] name="log"
              arguments[0]: CallExpression[831,839]
                callee: Identifier[831,836] name="write"
                arguments: Literal[837,838] value=5 raw="5"
              arguments[1]: CallExpression[841,849]
                callee: Identifier[841,847] name="shaped"
```

## prints {"mode":"minify"}: code

```
var state;function assigned(x){return state=void console.log("assigned",x)}function sequenced(x){return state=x,console.log("sequenced",x),void state++}function nested(x){return state=(console.log("nested",x),void 0)}function compound(x){return state+=void x}console.log(assigned(1),state);console.log(sequenced(2),state);console.log(nested(3),state);console.log(compound(4),state);(function(){var label="moved";var write=function(x){return void console.log(label,x)};function shaped(){var value={count:1};console.log("body",value);return void console.log("tail",value.count)}console.log(write(5),shaped())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var state;function assigned(x){state=void console.log("assigned",x)}function sequenced(x){state=x,console.log("sequenced",x),state++}function nested(x){state=(console.log("nested",x),void 0)}function compound(x){return state+=void x}console.log(assigned(1),state),console.log(sequenced(2),state),console.log(nested(3),state),console.log(compound(4),state),console.log(void console.log("moved",5),function(){var value={count:1};console.log("body",value),console.log("tail",value.count)}());
```

## prints {"mode":"beautify"}: code

```
var state;
function assigned(x) {
  return state = void console.log("assigned", x);
}
function sequenced(x) {
  return state = x, console.log("sequenced", x), void state++;
}
function nested(x) {
  return state = (console.log("nested", x), void 0);
}
function compound(x) {
  return state += void x;
}
console.log(assigned(1), state);
console.log(sequenced(2), state);
console.log(nested(3), state);
console.log(compound(4), state);
(
  function() {
    var label = "moved";
    var write =
      function(x) {
        return void console.log(label, x);
      };
    function shaped() {
      var value = { count: 1 };
      console.log("body", value);
      return void console.log("tail", value.count);
    }
    console.log(write(5), shaped());
  }
)();
```

## prints {"mode":"copy"}: code

```
var state;
function assigned(x) {
	return (state = void console.log("assigned", x));
}
function sequenced(x) {
	return (state = x), (console.log("sequenced", x), void state++);
}
function nested(x) {
	return (state = (console.log("nested", x), void 0));
}
// A compound assignment's value is no `void`, so its `return` stays.
function compound(x) {
	return (state += void x);
}
console.log(assigned(1), state);
console.log(sequenced(2), state);
console.log(nested(3), state);
console.log(compound(4), state);

// Moving a function to its one call keeps that call's undefined value.
(function () {
	var label = "moved";
	var write = function (x) {
		return void console.log(label, x);
	};
	function shaped() {
		var value = { count: 1 };
		console.log("body", value);
		return void console.log("tail", value.count);
	}
	console.log(write(5), shaped());
})();

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var state;function assigned(x){state=void console.log(`assigned`,x)}function sequenced(x){state=x,console.log(`sequenced`,x),state++}function nested(x){state=(console.log(`nested`,x),void 0)}function compound(x){return state+=void x}console.log(assigned(1),state),console.log(sequenced(2),state),console.log(nested(3),state),console.log(compound(4),state),console.log(void console.log(`moved`,5),(value=>(console.log(`body`,value),void console.log(`tail`,value.count)))({count:1}));
```
