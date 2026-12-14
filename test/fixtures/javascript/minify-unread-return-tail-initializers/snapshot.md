## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] var[23,26] name[27,33] ,[33,34] name[35,36] =[37,38] name[39,44] ;[44,45] function[47,55] name[56,61] ([61,62] )[62,63] {[64,65] return[68,74] name[75,76] ++/--[76,78] </>/<=/>=[79,80] num[81,82] ;[82,83] }[85,86] function[88,96] name[97,105] ([105,106] )[106,107] {[108,109] return[112,118] num[119,120] ;[120,121] }[123,124] ([126,127] function[127,135] ([136,137] name[137,143] )[143,144] {[145,146] if[149,151] ([152,153] name[153,158] ([158,159] )[159,160] )[160,161] return[162,168] ;[168,169] var[172,175] name[176,180] =[181,182] ([183,184] name[184,190] =[191,192] num[193,194] )[194,195] ;[195,196] name[199,205] ;[205,206] }[208,209] )[209,210] ([210,211] name[211,219] ([219,220] )[220,221] )[221,222] ;[222,223] return[225,231] name[232,238] ;[238,239] }[240,241] name[242,249] .[249,250] name[250,253] ([253,254] name[254,257] ([257,258] num[258,259] )[259,260] ,[260,261] name[262,265] ([265,266] num[266,267] )[267,268] )[268,269] ;[269,270] function[272,280] name[281,289] ([289,290] name[290,294] )[294,295] {[296,297] var[299,302] name[303,307] ;[307,308] ([310,311] function[311,319] ([320,321] )[321,322] {[323,324] name[327,331] =[332,333] function[334,342] ([343,344] )[344,345] {[346,347] return[348,354] name[355,360] ;[360,361] }[362,363] ;[363,364] if[367,369] ([370,371] name[371,375] )[375,376] return[377,383] ;[383,384] var[387,390] name[391,396] =[397,398] {[399,400] }[400,401] ;[401,402] }[404,405] )[405,406] ([406,407] )[407,408] ;[408,409] return[411,417] typeof[418,424] name[425,429] ([429,430] )[430,431] ;[431,432] }[433,434] name[435,442] .[442,443] name[443,446] ([446,447] name[447,455] ([455,456] false[456,461] )[461,462] ,[462,463] name[464,472] ([472,473] true[473,477] )[477,478] )[478,479] ;[479,480] end=481
```

## parses: tree

```
Program[0,481] sourceType="module"
  body[0]: FunctionDeclaration[0,241]
    id: Identifier[9,12] name="run"
    params: Identifier[13,18] name="start"
    body: BlockStatement[20,241]
      body[0]: VariableDeclaration[23,45] kind="var"
        declarations[0]: VariableDeclarator[27,33]
          id: Identifier[27,33] name="target"
        declarations[1]: VariableDeclarator[35,44]
          id: Identifier[35,36] name="n"
          init: Identifier[39,44] name="start"
      body[1]: FunctionDeclaration[47,86]
        id: Identifier[56,61] name="check"
        body: BlockStatement[64,86]
          body: ReturnStatement[68,83]
            argument: BinaryExpression[75,82] operator=">"
              left: UpdateExpression[75,78] operator="++"
                argument: Identifier[75,76] name="n"
              right: Literal[81,82] value=0 raw="0"
      body[2]: FunctionDeclaration[88,124]
        id: Identifier[97,105] name="argument"
        body: BlockStatement[108,124]
          body: ReturnStatement[112,121]
            argument: Literal[119,120] value=0 raw="0"
      body[3]: ExpressionStatement[126,223]
        expression: CallExpression[126,222]
          callee: FunctionExpression[127,209]
            params: Identifier[137,143] name="unused"
            body: BlockStatement[145,209]
              body[0]: IfStatement[149,169]
                test: CallExpression[153,160]
                  callee: Identifier[153,158] name="check"
                consequent: ReturnStatement[162,169]
              body[1]: VariableDeclaration[172,196] kind="var"
                declarations: VariableDeclarator[176,195]
                  id: Identifier[176,180] name="dead"
                  init: AssignmentExpression[184,194] operator="="
                    left: Identifier[184,190] name="target"
                    right: Literal[193,194] value=1 raw="1"
              body[2]: ExpressionStatement[199,206]
                expression: Identifier[199,205] name="unused"
          arguments: CallExpression[211,221]
            callee: Identifier[211,219] name="argument"
      body[4]: ReturnStatement[225,239]
        argument: Identifier[232,238] name="target"
  body[1]: ExpressionStatement[242,270]
    expression: CallExpression[242,269]
      callee: MemberExpression[242,253]
        object: Identifier[242,249] name="console"
        property: Identifier[250,253] name="log"
      arguments[0]: CallExpression[254,260]
        callee: Identifier[254,257] name="run"
        arguments: Literal[258,259] value=0 raw="0"
      arguments[1]: CallExpression[262,268]
        callee: Identifier[262,265] name="run"
        arguments: Literal[266,267] value=1 raw="1"
  body[2]: FunctionDeclaration[272,434]
    id: Identifier[281,289] name="captured"
    params: Identifier[290,294] name="flag"
    body: BlockStatement[296,434]
      body[0]: VariableDeclaration[299,308] kind="var"
        declarations: VariableDeclarator[303,307]
          id: Identifier[303,307] name="read"
      body[1]: ExpressionStatement[310,409]
        expression: CallExpression[310,408]
          callee: FunctionExpression[311,405]
            body: BlockStatement[323,405]
              body[0]: ExpressionStatement[327,364]
                expression: AssignmentExpression[327,363] operator="="
                  left: Identifier[327,331] name="read"
                  right: FunctionExpression[334,363]
                    body: BlockStatement[346,363]
                      body: ReturnStatement[348,361]
                        argument: Identifier[355,360] name="value"
              body[1]: IfStatement[367,384]
                test: Identifier[371,375] name="flag"
                consequent: ReturnStatement[377,384]
              body[2]: VariableDeclaration[387,402] kind="var"
                declarations: VariableDeclarator[391,401]
                  id: Identifier[391,396] name="value"
                  init: ObjectExpression[399,401]
      body[2]: ReturnStatement[411,432]
        argument: UnaryExpression[418,431] prefix operator="typeof"
          argument: CallExpression[425,431]
            callee: Identifier[425,429] name="read"
  body[3]: ExpressionStatement[435,480]
    expression: CallExpression[435,479]
      callee: MemberExpression[435,446]
        object: Identifier[435,442] name="console"
        property: Identifier[443,446] name="log"
      arguments[0]: CallExpression[447,462]
        callee: Identifier[447,455] name="captured"
        arguments: Literal[456,461] value=false raw="false"
      arguments[1]: CallExpression[464,478]
        callee: Identifier[464,472] name="captured"
        arguments: Literal[473,477] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function run(start) {
  var target, n = start;
  function check() {
    return n++ > 0;
  }
  function argument() {
    return 0;
  }
  (
    function(unused) {
      if (check()) return;
      var dead = target = 1;
      unused;
    }
  )(argument());
  return target;
}
console.log(run(0), run(1));
function captured(flag) {
  var read;
  (
    function() {
      read =
        function() {
          return value;
        };
      if (flag) return;
      var value = {};
    }
  )();
  return typeof read();
}
console.log(captured(false), captured(true));
```

## prints {"mode":"minify"}: code

```
function run(start){var target,n=start;function check(){return n++>0}function argument(){return 0}(function(unused){if(check())return;var dead=target=1;unused})(argument());return target}console.log(run(0),run(1));function captured(flag){var read;(function(){read=function(){return value};if(flag)return;var value={}})();return typeof read()}console.log(captured(false),captured(true));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function run(start){var target,n=start;return function(){if(!(n++>0))target=1}(),target}console.log(run(0),run(1));function captured(flag){var read;return function(){read=function(){return value};if(!flag)var value={}}(),typeof read()}console.log(captured(!1),captured(!0));
```

## prints {"mode":"copy"}: code

```
function run(start) {
	var target, n = start;
	function check() {
		return n++ > 0;
	}
	function argument() {
		return 0;
	}
	(function (unused) {
		if (check()) return;
		var dead = (target = 1);
		unused;
	})(argument());
	return target;
}
console.log(run(0), run(1));

function captured(flag) {
	var read;
	(function () {
		read = function () { return value; };
		if (flag) return;
		var value = {};
	})();
	return typeof read();
}
console.log(captured(false), captured(true));

```
