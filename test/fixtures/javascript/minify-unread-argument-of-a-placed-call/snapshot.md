## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] ([40,41] name[41,44] .[44,45] name[45,49] ([49,50] name[50,55] )[55,56] ,[56,57] name[58,63] )[63,64] ;[64,65] ([66,67] function[67,75] ([76,77] name[77,82] )[82,83] {[84,85] ([87,88] function[88,96] ([97,98] name[98,103] )[103,104] {[105,106] return[109,115] name[116,120] ([120,121] name[121,126] )[126,127] ,[127,128] ([129,130] name[130,135] =[136,137] name[138,142] ([142,143] string[143,150|144,149]="after" )[150,151] )[151,152] ;[152,153] }[155,156] )[156,157] ([157,158] name[158,163] )[163,164] ;[164,165] function[167,175] name[176,180] ([180,181] name[181,186] )[186,187] {[188,189] name[192,197] =[198,199] num[200,201] ;[201,202] }[204,205] }[206,207] )[207,208] ([208,209] num[209,210] )[210,211] ;[211,212] ([213,214] function[214,222] ([223,224] name[224,229] )[229,230] {[231,232] ([234,235] function[235,243] ([244,245] name[245,250] )[250,251] {[252,253] return[256,262] name[263,268] ([268,269] name[269,274] )[274,275] ,[275,276] ([277,278] name[278,283] =[284,285] name[286,290] ([290,291] string[291,297|292,296]="last" )[297,298] )[298,299] ;[299,300] }[302,303] )[303,304] ([304,305] name[305,310] )[310,311] ;[311,312] function[314,322] name[323,328] ([328,329] name[329,334] )[334,335] {[336,337] name[340,345] =[346,347] num[348,349] ;[349,350] name[353,357] ([357,358] name[358,363] )[363,364] ;[364,365] }[367,368] }[369,370] )[370,371] ([371,372] num[372,373] )[373,374] ;[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[388,391] .[391,392] name[392,396] ([396,397] )[397,398] )[398,399] ;[399,400] end=401
```

## parses: tree

```
Program[0,401] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,65] kind="const"
    declarations: VariableDeclarator[22,64]
      id: Identifier[22,26] name="call"
      init: ArrowFunctionExpression[29,64] expression
        params: Identifier[30,35] name="value"
        body: SequenceExpression[41,63]
          expressions[0]: CallExpression[41,56]
            callee: MemberExpression[41,49]
              object: Identifier[41,44] name="log"
              property: Identifier[45,49] name="push"
            arguments: Identifier[50,55] name="value"
          expressions[1]: Identifier[58,63] name="value"
  body[2]: ExpressionStatement[66,212]
    expression: CallExpression[66,211]
      callee: FunctionExpression[67,207]
        params: Identifier[77,82] name="outer"
        body: BlockStatement[84,207]
          body[0]: ExpressionStatement[87,165]
            expression: CallExpression[87,164]
              callee: FunctionExpression[88,156]
                params: Identifier[98,103] name="inner"
                body: BlockStatement[105,156]
                  body: ReturnStatement[109,153]
                    argument: SequenceExpression[116,152]
                      expressions[0]: CallExpression[116,127]
                        callee: Identifier[116,120] name="sets"
                        arguments: Identifier[121,126] name="inner"
                      expressions[1]: AssignmentExpression[130,151] operator="="
                        left: Identifier[130,135] name="inner"
                        right: CallExpression[138,151]
                          callee: Identifier[138,142] name="call"
                          arguments: Literal[143,150] value="after" raw="\"after\""
              arguments: Identifier[158,163] name="outer"
          body[1]: FunctionDeclaration[167,205]
            id: Identifier[176,180] name="sets"
            params: Identifier[181,186] name="value"
            body: BlockStatement[188,205]
              body: ExpressionStatement[192,202]
                expression: AssignmentExpression[192,201] operator="="
                  left: Identifier[192,197] name="value"
                  right: Literal[200,201] value=1 raw="1"
      arguments: Literal[209,210] value=1 raw="1"
  body[3]: ExpressionStatement[213,375]
    expression: CallExpression[213,374]
      callee: FunctionExpression[214,370]
        params: Identifier[224,229] name="outer"
        body: BlockStatement[231,370]
          body[0]: ExpressionStatement[234,312]
            expression: CallExpression[234,311]
              callee: FunctionExpression[235,303]
                params: Identifier[245,250] name="inner"
                body: BlockStatement[252,303]
                  body: ReturnStatement[256,300]
                    argument: SequenceExpression[263,299]
                      expressions[0]: CallExpression[263,275]
                        callee: Identifier[263,268] name="reads"
                        arguments: Identifier[269,274] name="inner"
                      expressions[1]: AssignmentExpression[278,298] operator="="
                        left: Identifier[278,283] name="inner"
                        right: CallExpression[286,298]
                          callee: Identifier[286,290] name="call"
                          arguments: Literal[291,297] value="last" raw="\"last\""
              arguments: Identifier[305,310] name="outer"
          body[1]: FunctionDeclaration[314,368]
            id: Identifier[323,328] name="reads"
            params: Identifier[329,334] name="value"
            body: BlockStatement[336,368]
              body[0]: ExpressionStatement[340,350]
                expression: AssignmentExpression[340,349] operator="="
                  left: Identifier[340,345] name="value"
                  right: Literal[348,349] value=2 raw="2"
              body[1]: ExpressionStatement[353,365]
                expression: CallExpression[353,364]
                  callee: Identifier[353,357] name="call"
                  arguments: Identifier[358,363] name="value"
      arguments: Literal[372,373] value=1 raw="1"
  body[4]: ExpressionStatement[376,400]
    expression: CallExpression[376,399]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments: CallExpression[388,398]
        callee: MemberExpression[388,396]
          object: Identifier[388,391] name="log"
          property: Identifier[392,396] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const call = (value) => (log.push(value), value);
(
  function (outer) {
    (
      function (inner) {
        return sets(inner), inner = call("after");
      }
    )(outer);
    function sets(value) {
      value = 1;
    }
  }
)(1);
(
  function (outer) {
    (
      function (inner) {
        return reads(inner), inner = call("last");
      }
    )(outer);
    function reads(value) {
      value = 2;
      call(value);
    }
  }
)(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const call=value=>(log.push(value),value);(function(outer){(function(inner){return sets(inner),inner=call("after")})(outer);function sets(value){value=1}})(1);(function(outer){(function(inner){return reads(inner),inner=call("last")})(outer);function reads(value){value=2;call(value)}})(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],call=value=>(log.push(value),value);!function(){var value1;call("after")}(),function(){var value1;call(2),call("last")}(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const call = (value) => (log.push(value), value);
(function (outer) {
	(function (inner) {
		return sets(inner), (inner = call("after"));
	})(outer);
	function sets(value) {
		value = 1;
	}
})(1);
(function (outer) {
	(function (inner) {
		return reads(inner), (inner = call("last"));
	})(outer);
	function reads(value) {
		value = 2;
		call(value);
	}
})(1);
console.log(log.join());

```
