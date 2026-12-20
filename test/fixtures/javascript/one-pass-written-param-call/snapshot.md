## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([14,15] function[15,23] ([24,25] name[25,26] )[26,27] {[28,29] return[32,38] ([39,40] name[40,41] =[42,43] num[44,45] )[45,46] ;[46,47] }[49,50] )[50,51] ([51,52] )[52,53] ,[53,54] ([56,57] function[57,65] ([66,67] )[67,68] {[69,70] var[73,76] name[77,78] ;[78,79] return[82,88] ([89,90] name[90,91] =[92,93] string[94,99|95,98]="set" )[99,100] ;[100,101] }[103,104] )[104,105] ([105,106] )[106,107] ,[107,108] ([110,111] function[111,119] ([120,121] name[121,122] )[122,123] {[124,125] name[128,129] =[130,131] num[132,133] ;[133,134] return[137,143] name[144,145] ;[145,146] }[148,149] )[149,150] ([150,151] )[151,152] ,[152,153] ([155,156] function[156,164] ([165,166] name[166,167] )[167,168] {[169,170] return[173,179] ([180,181] name[181,182] =[183,184] name[185,186] +/-[187,188] num[189,190] )[190,191] ;[191,192] }[194,195] )[195,196] ([196,197] )[197,198] )[199,200] ;[200,201] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body: ExpressionStatement[0,201]
    expression: CallExpression[0,200]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[14,53]
        callee: FunctionExpression[15,50]
          params: Identifier[25,26] name="a"
          body: BlockStatement[28,50]
            body: ReturnStatement[32,47]
              argument: AssignmentExpression[40,45] operator="="
                left: Identifier[40,41] name="a"
                right: Literal[44,45] value=5 raw="5"
      arguments[1]: CallExpression[56,107]
        callee: FunctionExpression[57,104]
          body: BlockStatement[69,104]
            body[0]: VariableDeclaration[73,79] kind="var"
              declarations: VariableDeclarator[77,78]
                id: Identifier[77,78] name="b"
            body[1]: ReturnStatement[82,101]
              argument: AssignmentExpression[90,99] operator="="
                left: Identifier[90,91] name="b"
                right: Literal[94,99] value="set" raw="\"set\""
      arguments[2]: CallExpression[110,152]
        callee: FunctionExpression[111,149]
          params: Identifier[121,122] name="c"
          body: BlockStatement[124,149]
            body[0]: ExpressionStatement[128,134]
              expression: AssignmentExpression[128,133] operator="="
                left: Identifier[128,129] name="c"
                right: Literal[132,133] value=7 raw="7"
            body[1]: ReturnStatement[137,146]
              argument: Identifier[144,145] name="c"
      arguments[3]: CallExpression[155,198]
        callee: FunctionExpression[156,195]
          params: Identifier[166,167] name="d"
          body: BlockStatement[169,195]
            body: ReturnStatement[173,192]
              argument: AssignmentExpression[181,190] operator="="
                left: Identifier[181,182] name="d"
                right: BinaryExpression[185,190] operator="+"
                  left: Identifier[185,186] name="d"
                  right: Literal[189,190] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (a) {
    return a = 5;
  }(),
  function () {
    var b;
    return b = "set";
  }(),
  function (c) {
    c = 7;
    return c;
  }(),
  function (d) {
    return d = d + 1;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function(a){return a=5}(),function(){var b;return b="set"}(),function(c){c=7;return c}(),function(d){return d=d+1}());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(5,"set",7,function(d){return d+1}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(5,"set",7,function(d){return d+1}());
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":true}}: code

```
console.log(5,"set",7,function(n){return n+1}());
```

## prints {"mode":"copy"}: code

```
console.log(
	(function (a) {
		return (a = 5);
	})(),
	(function () {
		var b;
		return (b = "set");
	})(),
	(function (c) {
		c = 7;
		return c;
	})(),
	(function (d) {
		return (d = d + 1);
	})()
);

```
