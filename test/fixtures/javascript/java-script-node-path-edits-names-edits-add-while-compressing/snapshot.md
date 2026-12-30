## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] {[7,8] name[10,14] ;[14,15] name[17,21] ([21,22] num[22,23] )[23,24] ;[24,25] }[26,27] function[28,36] name[37,40] ([40,41] name[41,46] )[46,47] {[48,49] var[51,54] name[55,62] =[63,64] num[65,66] ;[66,67] var[69,72] name[73,79] =[80,81] num[82,83] ;[83,84] var[86,89] name[90,94] =[95,96] num[97,98] ;[98,99] name[101,106] ;[106,107] name[109,115] ;[115,116] name[118,126] ;[126,127] name[129,134] ;[134,135] return[137,143] name[144,148] +/-[149,150] name[151,156] ;[156,157] }[158,159] name[160,164] ([164,165] name[165,168] ([168,169] num[169,170] )[170,171] )[171,172] ;[172,173] name[174,178] ([178,179] name[179,182] ([182,183] num[183,184] )[184,185] )[185,186] ;[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body[0]: IfStatement[0,27]
    test: Literal[4,5] value=0 raw="0"
    consequent: BlockStatement[7,27]
      body[0]: ExpressionStatement[10,15]
        expression: Identifier[10,14] name="DEAD"
      body[1]: ExpressionStatement[17,25]
        expression: CallExpression[17,24]
          callee: Identifier[17,21] name="mark"
          arguments: Literal[22,23] value=1 raw="1"
  body[1]: FunctionDeclaration[28,159]
    id: Identifier[37,40] name="run"
    params: Identifier[41,46] name="first"
    body: BlockStatement[48,159]
      body[0]: VariableDeclaration[51,67] kind="var"
        declarations: VariableDeclarator[55,66]
          id: Identifier[55,62] name="counted"
          init: Literal[65,66] value=1 raw="1"
      body[1]: VariableDeclaration[69,84] kind="var"
        declarations: VariableDeclarator[73,83]
          id: Identifier[73,79] name="unread"
          init: Literal[82,83] value=2 raw="2"
      body[2]: VariableDeclaration[86,99] kind="var"
        declarations: VariableDeclarator[90,98]
          id: Identifier[90,94] name="kept"
          init: Literal[97,98] value=3 raw="3"
      body[3]: ExpressionStatement[101,107]
        expression: Identifier[101,106] name="READS"
      body[4]: ExpressionStatement[109,116]
        expression: Identifier[109,115] name="WRITES"
      body[5]: ExpressionStatement[118,127]
        expression: Identifier[118,126] name="DECLARES"
      body[6]: ExpressionStatement[129,135]
        expression: Identifier[129,134] name="LOOPS"
      body[7]: ReturnStatement[137,157]
        argument: BinaryExpression[144,156] operator="+"
          left: Identifier[144,148] name="kept"
          right: Identifier[151,156] name="first"
  body[2]: ExpressionStatement[160,173]
    expression: CallExpression[160,172]
      callee: Identifier[160,164] name="mark"
      arguments: CallExpression[165,171]
        callee: Identifier[165,168] name="run"
        arguments: Literal[169,170] value=5 raw="5"
  body[3]: ExpressionStatement[174,187]
    expression: CallExpression[174,186]
      callee: Identifier[174,178] name="mark"
      arguments: CallExpression[179,185]
        callee: Identifier[179,182] name="run"
        arguments: Literal[183,184] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
if (0) {
  DEAD;
  mark(1);
}
function run(first) {
  var counted = 1;
  var unread = 2;
  var kept = 3;
  READS;
  WRITES;
  DECLARES;
  LOOPS;
  return kept + first;
}
mark(run(5));
mark(run(6));
```

## prints {"mode":"minify"}: code

```
if(0){DEAD;mark(1)}function run(first){var counted=1;var unread=2;var kept=3;READS;WRITES;DECLARES;LOOPS;return kept+first}mark(run(5));mark(run(6));
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"DEAD","do":"replaceWith","args":["var dead = mark(0);"]},{"type":"ExpressionStatement","source":"READS","do":"replaceWith","args":["mark(unread, first);"]},{"type":"ExpressionStatement","source":"WRITES","do":"replaceWith","args":["counted = 4; mark(counted);"]},{"type":"ExpressionStatement","source":"DECLARES","do":"replaceWith","args":["function added(e) { return e; } class Added {} let e = added(new Added()); mark(e);"]},{"type":"ExpressionStatement","source":"LOOPS","do":"replaceWith","args":["for (var i = 0; i < 2; i++) kept++;"]}]}}: code

```
if(0){var dead;mark(1)}function r(first){var counted=1,unread=2,kept=3;mark(unread,first),counted=4,mark(counted);function added(e){return e}class Added{}let e=added(new Added);mark(e);for(var i=0;i<2;i++)kept++;return kept+first}mark(r(5)),mark(r(6));
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"DEAD","do":"replaceWith","args":["var dead = mark(0);"]},{"type":"ExpressionStatement","source":"READS","do":"replaceWith","args":["mark(unread, first);"]},{"type":"ExpressionStatement","source":"WRITES","do":"replaceWith","args":["counted = 4; mark(counted);"]},{"type":"ExpressionStatement","source":"DECLARES","do":"replaceWith","args":["function added(e) { return e; } class Added {} let e = added(new Added()); mark(e);"]},{"type":"ExpressionStatement","source":"LOOPS","do":"replaceWith","args":["for (var i = 0; i < 2; i++) kept++;"]}]}}: visits

```
ExpressionStatement[10,15] !replaceWith
ExpressionStatement[17,25]
/ExpressionStatement
ExpressionStatement[101,107] !replaceWith
ExpressionStatement[101,101]
/ExpressionStatement
ExpressionStatement[109,116] !replaceWith
ExpressionStatement[109,109]
/ExpressionStatement
ExpressionStatement[109,109]
/ExpressionStatement
ExpressionStatement[118,127] !replaceWith
ExpressionStatement[118,118]
/ExpressionStatement
ExpressionStatement[129,135] !replaceWith
ExpressionStatement[129,129]
/ExpressionStatement
ExpressionStatement[160,173]
/ExpressionStatement
ExpressionStatement[174,187]
/ExpressionStatement
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"DEAD","do":"replaceWith","args":["var dead = mark(0);"]},{"type":"ExpressionStatement","source":"READS","do":"replaceWith","args":["mark(unread, first);"]},{"type":"ExpressionStatement","source":"WRITES","do":"replaceWith","args":["counted = 4; mark(counted);"]},{"type":"ExpressionStatement","source":"DECLARES","do":"replaceWith","args":["function added(e) { return e; } class Added {} let e = added(new Added()); mark(e);"]},{"type":"ExpressionStatement","source":"LOOPS","do":"replaceWith","args":["for (var i = 0; i < 2; i++) kept++;"]}]}}: code

```
if(0){var dead;mark(1)}function run(first){var counted=1,unread=2,kept=3;mark(unread,first),counted=4,mark(counted);function added(e){return e}class Added{}let e=added(new Added);mark(e);for(var i=0;i<2;i++)kept++;return kept+first}mark(run(5)),mark(run(6));
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"DEAD","do":"replaceWith","args":["var dead = mark(0);"]},{"type":"ExpressionStatement","source":"READS","do":"replaceWith","args":["mark(unread, first);"]},{"type":"ExpressionStatement","source":"WRITES","do":"replaceWith","args":["counted = 4; mark(counted);"]},{"type":"ExpressionStatement","source":"DECLARES","do":"replaceWith","args":["function added(e) { return e; } class Added {} let e = added(new Added()); mark(e);"]},{"type":"ExpressionStatement","source":"LOOPS","do":"replaceWith","args":["for (var i = 0; i < 2; i++) kept++;"]}]}}: visits

```
ExpressionStatement[10,15] !replaceWith
ExpressionStatement[17,25]
/ExpressionStatement
ExpressionStatement[101,107] !replaceWith
ExpressionStatement[101,101]
/ExpressionStatement
ExpressionStatement[109,116] !replaceWith
ExpressionStatement[109,109]
/ExpressionStatement
ExpressionStatement[109,109]
/ExpressionStatement
ExpressionStatement[118,127] !replaceWith
ExpressionStatement[118,118]
/ExpressionStatement
ExpressionStatement[129,135] !replaceWith
ExpressionStatement[129,129]
/ExpressionStatement
ExpressionStatement[160,173]
/ExpressionStatement
ExpressionStatement[174,187]
/ExpressionStatement
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"READS","do":"replaceWith","args":["eval(\"counted + unread\");"]}]}}: code

```
function run(first){var counted=1,unread=2,kept=3;return eval("counted + unread"),WRITES,DECLARES,LOOPS,kept+first}mark(run(5)),mark(run(6));
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"READS","do":"replaceWith","args":["eval(\"counted + unread\");"]}]}}: visits

```
ExpressionStatement[10,15]
/ExpressionStatement
ExpressionStatement[17,25]
/ExpressionStatement
ExpressionStatement[101,107] !replaceWith
ExpressionStatement[101,101]
/ExpressionStatement
ExpressionStatement[109,116]
/ExpressionStatement
ExpressionStatement[118,127]
/ExpressionStatement
ExpressionStatement[129,135]
/ExpressionStatement
ExpressionStatement[160,173]
/ExpressionStatement
ExpressionStatement[174,187]
/ExpressionStatement
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"READS","do":"replaceWith","args":["arguments[0] = 9;"]}]}}: code

```
function run(first){var counted=1,unread=2,kept=3;return arguments[0]=9,WRITES,DECLARES,LOOPS,kept+first}mark(run(5)),mark(run(6));
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement"],"at":[{"type":"ExpressionStatement","source":"READS","do":"replaceWith","args":["arguments[0] = 9;"]}]}}: visits

```
ExpressionStatement[10,15]
/ExpressionStatement
ExpressionStatement[17,25]
/ExpressionStatement
ExpressionStatement[101,107] !replaceWith
ExpressionStatement[101,101]
/ExpressionStatement
ExpressionStatement[109,116]
/ExpressionStatement
ExpressionStatement[118,127]
/ExpressionStatement
ExpressionStatement[129,135]
/ExpressionStatement
ExpressionStatement[160,173]
/ExpressionStatement
ExpressionStatement[174,187]
/ExpressionStatement
```

## prints {"mode":"copy"}: code

```
if (0) {
	DEAD;
	mark(1);
}
function run(first) {
	var counted = 1;
	var unread = 2;
	var kept = 3;
	READS;
	WRITES;
	DECLARES;
	LOOPS;
	return kept + first;
}
mark(run(5));
mark(run(6));

```
