## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,25] ;[25,26] name[28,29] =[30,31] ([32,33] name[33,34] ([34,35] )[35,36] ,[36,37] num[38,39] )[39,40] ;[40,41] function[43,51] name[52,53] ([53,54] )[54,55] {[56,57] name[60,67] .[67,68] name[68,71] ([71,72] name[72,73] )[73,74] ;[74,75] }[77,78] name[80,87] .[87,88] name[88,91] ([91,92] name[92,93] )[93,94] ;[94,95] }[96,97] name[98,103] ([103,104] )[104,105] ;[105,106] function[107,115] name[116,121] ([121,122] )[122,123] {[124,125] var[127,130] name[131,132] ;[132,133] name[135,136] =[137,138] num[139,140] ;[140,141] function[143,151] name[152,153] ([153,154] )[154,155] {[156,157] name[160,167] .[167,168] name[168,171] ([171,172] name[172,173] )[173,174] ;[174,175] }[177,178] name[180,181] ([181,182] )[182,183] ;[183,184] }[185,186] name[187,192] ([192,193] )[193,194] ;[194,195] function[196,204] name[205,211] ([211,212] )[212,213] {[214,215] var[217,220] name[221,222] ;[222,223] name[225,226] =[227,228] ([229,230] name[230,231] ([231,232] )[232,233] ,[233,234] num[235,236] )[236,237] ;[237,238] function[240,248] name[249,250] ([250,251] )[251,252] {[253,254] function[257,265] name[266,267] ([267,268] )[268,269] {[270,271] name[275,282] .[282,283] name[283,286] ([286,287] name[287,288] )[288,289] ;[289,290] }[293,294] name[297,298] ([298,299] )[299,300] ;[300,301] }[303,304] name[306,313] .[313,314] name[314,317] ([317,318] name[318,319] )[319,320] ;[320,321] }[322,323] name[324,330] ([330,331] )[331,332] ;[332,333] end=334
```

## parses: tree

```
Program[0,334] sourceType="module"
  body[0]: FunctionDeclaration[0,97]
    id: Identifier[9,14] name="first"
    body: BlockStatement[17,97]
      body[0]: VariableDeclaration[20,26] kind="var"
        declarations: VariableDeclarator[24,25]
          id: Identifier[24,25] name="t"
      body[1]: ExpressionStatement[28,41]
        expression: AssignmentExpression[28,40] operator="="
          left: Identifier[28,29] name="t"
          right: SequenceExpression[33,39]
            expressions[0]: CallExpression[33,36]
              callee: Identifier[33,34] name="h"
            expressions[1]: Literal[38,39] value=4 raw="4"
      body[2]: FunctionDeclaration[43,78]
        id: Identifier[52,53] name="h"
        body: BlockStatement[56,78]
          body: ExpressionStatement[60,75]
            expression: CallExpression[60,74]
              callee: MemberExpression[60,71]
                object: Identifier[60,67] name="console"
                property: Identifier[68,71] name="log"
              arguments: Identifier[72,73] name="t"
      body[3]: ExpressionStatement[80,95]
        expression: CallExpression[80,94]
          callee: MemberExpression[80,91]
            object: Identifier[80,87] name="console"
            property: Identifier[88,91] name="log"
          arguments: Identifier[92,93] name="t"
  body[1]: ExpressionStatement[98,106]
    expression: CallExpression[98,105]
      callee: Identifier[98,103] name="first"
  body[2]: FunctionDeclaration[107,186]
    id: Identifier[116,121] name="after"
    body: BlockStatement[124,186]
      body[0]: VariableDeclaration[127,133] kind="var"
        declarations: VariableDeclarator[131,132]
          id: Identifier[131,132] name="t"
      body[1]: ExpressionStatement[135,141]
        expression: AssignmentExpression[135,140] operator="="
          left: Identifier[135,136] name="t"
          right: Literal[139,140] value=4 raw="4"
      body[2]: FunctionDeclaration[143,178]
        id: Identifier[152,153] name="h"
        body: BlockStatement[156,178]
          body: ExpressionStatement[160,175]
            expression: CallExpression[160,174]
              callee: MemberExpression[160,171]
                object: Identifier[160,167] name="console"
                property: Identifier[168,171] name="log"
              arguments: Identifier[172,173] name="t"
      body[3]: ExpressionStatement[180,184]
        expression: CallExpression[180,183]
          callee: Identifier[180,181] name="h"
  body[3]: ExpressionStatement[187,195]
    expression: CallExpression[187,194]
      callee: Identifier[187,192] name="after"
  body[4]: FunctionDeclaration[196,323]
    id: Identifier[205,211] name="nested"
    body: BlockStatement[214,323]
      body[0]: VariableDeclaration[217,223] kind="var"
        declarations: VariableDeclarator[221,222]
          id: Identifier[221,222] name="t"
      body[1]: ExpressionStatement[225,238]
        expression: AssignmentExpression[225,237] operator="="
          left: Identifier[225,226] name="t"
          right: SequenceExpression[230,236]
            expressions[0]: CallExpression[230,233]
              callee: Identifier[230,231] name="h"
            expressions[1]: Literal[235,236] value=0 raw="0"
      body[2]: FunctionDeclaration[240,304]
        id: Identifier[249,250] name="h"
        body: BlockStatement[253,304]
          body[0]: FunctionDeclaration[257,294]
            id: Identifier[266,267] name="g"
            body: BlockStatement[270,294]
              body: ExpressionStatement[275,290]
                expression: CallExpression[275,289]
                  callee: MemberExpression[275,286]
                    object: Identifier[275,282] name="console"
                    property: Identifier[283,286] name="log"
                  arguments: Identifier[287,288] name="t"
          body[1]: ExpressionStatement[297,301]
            expression: CallExpression[297,300]
              callee: Identifier[297,298] name="g"
      body[3]: ExpressionStatement[306,321]
        expression: CallExpression[306,320]
          callee: MemberExpression[306,317]
            object: Identifier[306,313] name="console"
            property: Identifier[314,317] name="log"
          arguments: Identifier[318,319] name="t"
  body[5]: ExpressionStatement[324,333]
    expression: CallExpression[324,332]
      callee: Identifier[324,330] name="nested"
```

## prints {"mode":"beautify"}: code

```
function first() {
  var t;
  t = (h(), 4);
  function h() {
    console.log(t);
  }
  console.log(t);
}
first();
function after() {
  var t;
  t = 4;
  function h() {
    console.log(t);
  }
  h();
}
after();
function nested() {
  var t;
  t = (h(), 0);
  function h() {
    function g() {
      console.log(t);
    }
    g();
  }
  console.log(t);
}
nested();
```

## prints {"mode":"minify"}: code

```
function first(){var t;t=(h(),4);function h(){console.log(t)}console.log(t)}first();function after(){var t;t=4;function h(){console.log(t)}h()}after();function nested(){var t;t=(h(),0);function h(){function g(){console.log(t)}g()}console.log(t)}nested();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function first(){var t=(console.log(t),4);console.log(t)}first();function after(){console.log(4)}after();function nested(){var t=(function(){console.log(t)}(),0);console.log(t)}nested();
```

## prints {"mode":"copy"}: code

```
function first() {
	var t;
	t = (h(), 4);
	function h() {
		console.log(t);
	}
	console.log(t);
}
first();
function after() {
	var t;
	t = 4;
	function h() {
		console.log(t);
	}
	h();
}
after();
function nested() {
	var t;
	t = (h(), 0);
	function h() {
		function g() {
			console.log(t);
		}
		g();
	}
	console.log(t);
}
nested();

```
