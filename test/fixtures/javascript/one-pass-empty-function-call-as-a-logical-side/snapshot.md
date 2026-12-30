## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,20] =[21,22] [[23,24] ][24,25] ;[25,26] function[27,35] name[36,39] ([39,40] name[40,44] )[44,45] {[46,47] name[49,54] .[54,55] name[55,59] ([59,60] name[60,64] )[64,65] ;[65,66] }[67,68] function[69,77] name[78,81] ([81,82] name[82,83] )[83,84] {[85,86] function[88,96] name[97,102] ([102,103] )[103,104] {[105,106] }[106,107] name[109,110] </>/<=/>=[111,113] num[114,115] &&[116,118] name[119,124] ([124,125] ([125,126] ([126,127] name[127,128] =[129,130] num[131,132] )[132,133] ,[133,134] num[135,136] )[136,137] )[137,138] ;[138,139] name[141,142] ||[143,145] name[146,151] ([151,152] ([152,153] name[153,154] =[155,156] num[157,158] )[158,159] )[159,160] ;[160,161] name[163,164] ?[165,166] name[167,172] ([172,173] ([173,174] name[174,175] =[176,177] num[178,179] )[179,180] )[180,181] :[182,183] num[184,185] ;[185,186] name[188,189] &&[190,192] name[193,198] ([198,199] ([199,200] name[200,203] ([203,204] string[204,207|205,206]="a" )[207,208] ,[208,209] name[210,213] ([213,214] string[214,217|215,216]="b" )[217,218] )[218,219] )[219,220] ;[220,221] name[223,224] &&[225,227] name[228,233] ([233,234] name[234,235] </>/<=/>=[236,237] num[238,239] ?[240,241] name[242,245] ([245,246] string[246,249|247,248]="c" )[249,250] :[251,252] name[253,256] ([256,257] string[257,260|258,259]="d" )[260,261] )[261,262] ;[262,263] return[265,271] name[272,273] ;[273,274] }[275,276] name[277,284] .[284,285] name[285,288] ([288,289] name[289,292] ([292,293] num[293,294] )[294,295] ,[295,296] name[297,300] ([300,301] num[301,302] )[302,303] ,[303,304] name[305,310] )[310,311] ;[311,312] end=313
```

## parses: tree

```
Program[0,313] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=1 raw="1"
  body[1]: VariableDeclaration[11,26] kind="var"
    declarations: VariableDeclarator[15,25]
      id: Identifier[15,20] name="calls"
      init: ArrayExpression[23,25]
  body[2]: FunctionDeclaration[27,68]
    id: Identifier[36,39] name="log"
    params: Identifier[40,44] name="name"
    body: BlockStatement[46,68]
      body: ExpressionStatement[49,66]
        expression: CallExpression[49,65]
          callee: MemberExpression[49,59]
            object: Identifier[49,54] name="calls"
            property: Identifier[55,59] name="push"
          arguments: Identifier[60,64] name="name"
  body[3]: FunctionDeclaration[69,276]
    id: Identifier[78,81] name="run"
    params: Identifier[82,83] name="x"
    body: BlockStatement[85,276]
      body[0]: FunctionDeclaration[88,107]
        id: Identifier[97,102] name="empty"
        body: BlockStatement[105,107]
      body[1]: ExpressionStatement[109,139]
        expression: LogicalExpression[109,138] operator="&&"
          left: BinaryExpression[109,115] operator=">="
            left: Identifier[109,110] name="x"
            right: Literal[114,115] value=0 raw="0"
          right: CallExpression[119,138]
            callee: Identifier[119,124] name="empty"
            arguments: SequenceExpression[126,136]
              expressions[0]: AssignmentExpression[127,132] operator="="
                left: Identifier[127,128] name="c"
                right: Literal[131,132] value=0 raw="0"
              expressions[1]: Literal[135,136] value=0 raw="0"
      body[2]: ExpressionStatement[141,161]
        expression: LogicalExpression[141,160] operator="||"
          left: Identifier[141,142] name="x"
          right: CallExpression[146,160]
            callee: Identifier[146,151] name="empty"
            arguments: AssignmentExpression[153,158] operator="="
              left: Identifier[153,154] name="c"
              right: Literal[157,158] value=2 raw="2"
      body[3]: ExpressionStatement[163,186]
        expression: ConditionalExpression[163,185]
          test: Identifier[163,164] name="x"
          consequent: CallExpression[167,181]
            callee: Identifier[167,172] name="empty"
            arguments: AssignmentExpression[174,179] operator="="
              left: Identifier[174,175] name="c"
              right: Literal[178,179] value=3 raw="3"
          alternate: Literal[184,185] value=0 raw="0"
      body[4]: ExpressionStatement[188,221]
        expression: LogicalExpression[188,220] operator="&&"
          left: Identifier[188,189] name="x"
          right: CallExpression[193,220]
            callee: Identifier[193,198] name="empty"
            arguments: SequenceExpression[200,218]
              expressions[0]: CallExpression[200,208]
                callee: Identifier[200,203] name="log"
                arguments: Literal[204,207] value="a" raw="\"a\""
              expressions[1]: CallExpression[210,218]
                callee: Identifier[210,213] name="log"
                arguments: Literal[214,217] value="b" raw="\"b\""
      body[5]: ExpressionStatement[223,263]
        expression: LogicalExpression[223,262] operator="&&"
          left: Identifier[223,224] name="x"
          right: CallExpression[228,262]
            callee: Identifier[228,233] name="empty"
            arguments: ConditionalExpression[234,261]
              test: BinaryExpression[234,239] operator=">"
                left: Identifier[234,235] name="x"
                right: Literal[238,239] value=1 raw="1"
              consequent: CallExpression[242,250]
                callee: Identifier[242,245] name="log"
                arguments: Literal[246,249] value="c" raw="\"c\""
              alternate: CallExpression[253,261]
                callee: Identifier[253,256] name="log"
                arguments: Literal[257,260] value="d" raw="\"d\""
      body[6]: ReturnStatement[265,274]
        argument: Identifier[272,273] name="c"
  body[4]: ExpressionStatement[277,312]
    expression: CallExpression[277,311]
      callee: MemberExpression[277,288]
        object: Identifier[277,284] name="console"
        property: Identifier[285,288] name="log"
      arguments[0]: CallExpression[289,295]
        callee: Identifier[289,292] name="run"
        arguments: Literal[293,294] value=0 raw="0"
      arguments[1]: CallExpression[297,303]
        callee: Identifier[297,300] name="run"
        arguments: Literal[301,302] value=2 raw="2"
      arguments[2]: Identifier[305,310] name="calls"
```

## prints {"mode":"beautify"}: code

```
var c = 1;
var calls = [];
function log(name) {
  calls.push(name);
}
function run(x) {
  function empty() {}
  x >= 0 && empty((c = 0, 0));
  x || empty(c = 2);
  x ? empty(c = 3) : 0;
  x && empty((log("a"), log("b")));
  x && empty(x > 1 ? log("c") : log("d"));
  return c;
}
console.log(run(0), run(2), calls);
```

## prints {"mode":"minify"}: code

```
var c=1;var calls=[];function log(name){calls.push(name)}function run(x){function empty(){}x>=0&&empty((c=0,0));x||empty(c=2);x?empty(c=3):0;x&&empty((log("a"),log("b")));x&&empty(x>1?log("c"):log("d"));return c}console.log(run(0),run(2),calls);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var c=1,calls=[];function log(name){calls.push(name)}function run(x){function empty(){}return x>=0&&(c=0),x||(c=2),x&&(c=3),x&&(log("a"),log("b")),x&&(x>1?log("c"):log("d")),c}console.log(run(0),run(2),calls);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"regionalBindings"}}: code

```
var n=1,c=[];function l(n){c.push(n)}function e(c){return c>=0&&(n=0),c||(n=2),c&&(n=3),c&&(l("a"),l("b")),c&&(c>1?l("c"):l("d")),n}console.log(e(0),e(2),c);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"regionalBindings"}}: check

```
throws: quoted callback changed its existing body or authored message
```

## prints {"mode":"copy"}: code

```
var c = 1;
var calls = [];
function log(name) {
	calls.push(name);
}
function run(x) {
	function empty() {}
	x >= 0 && empty(((c = 0), 0));
	x || empty((c = 2));
	x ? empty((c = 3)) : 0;
	x && empty((log("a"), log("b")));
	x && empty(x > 1 ? log("c") : log("d"));
	return c;
}
console.log(run(0), run(2), calls);

```
