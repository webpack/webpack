## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] while[23,28] ([29,30] name[30,31] ++/--[31,33] )[33,34] {[35,36] if[39,41] ([42,43] name[43,44] )[44,45] continue[46,54] ;[54,55] if[58,60] ([61,62] name[62,63] )[63,64] continue[65,73] ;[73,74] }[76,77] return[79,85] name[86,87] ;[87,88] }[89,90] function[91,99] name[100,101] ([101,102] name[102,103] ,[103,104] name[105,106] )[106,107] {[108,109] while[111,116] ([117,118] name[118,119] )[119,120] {[121,122] if[125,127] ([128,129] name[129,130] )[130,131] {[132,133] throw[137,142] name[143,144] ;[144,145] }[148,149] throw[152,157] name[158,159] ;[159,160] }[162,163] throw[165,170] name[171,172] ;[172,173] }[174,175] function[176,184] name[185,186] ([186,187] name[187,188] ,[188,189] name[190,191] )[191,192] {[193,194] switch[196,202] ([203,204] name[204,205] )[205,206] {[207,208] case[211,215] num[216,217] :[217,218] {[219,220] for[224,227] ([228,229] var[229,232] name[233,234] name[235,237] name[238,239] )[239,240] name[241,248] .[248,249] name[249,252] ([252,253] name[253,254] )[254,255] ;[255,256] }[259,260] }[262,263] }[264,265] name[266,273] .[273,274] name[274,277] ([277,278] name[278,279] ([279,280] num[280,281] ,[281,282] num[283,284] ,[284,285] num[286,287] )[287,288] )[288,289] ;[289,290] try[291,294] {[295,296] name[298,299] ([299,300] num[300,301] ,[301,302] num[303,304] )[304,305] ;[305,306] }[307,308] catch[309,314] ([315,316] name[316,317] )[317,318] {[319,320] name[322,329] .[329,330] name[330,333] ([333,334] name[334,335] )[335,336] ;[336,337] }[338,339] name[340,341] ([341,342] num[342,343] ,[343,344] [[345,346] num[346,347] ][347,348] )[348,349] ;[349,350] end=351
```

## parses: tree

```
Program[0,351] sourceType="module"
  body[0]: FunctionDeclaration[0,90]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[14,15] name="a"
    params[2]: Identifier[17,18] name="b"
    body: BlockStatement[20,90]
      body[0]: WhileStatement[23,77]
        test: UpdateExpression[30,33] operator="--"
          argument: Identifier[30,31] name="x"
        body: BlockStatement[35,77]
          body[0]: IfStatement[39,55]
            test: Identifier[43,44] name="a"
            consequent: ContinueStatement[46,55]
          body[1]: IfStatement[58,74]
            test: Identifier[62,63] name="b"
            consequent: ContinueStatement[65,74]
      body[1]: ReturnStatement[79,88]
        argument: Identifier[86,87] name="x"
  body[1]: FunctionDeclaration[91,175]
    id: Identifier[100,101] name="g"
    params[0]: Identifier[102,103] name="x"
    params[1]: Identifier[105,106] name="y"
    body: BlockStatement[108,175]
      body[0]: WhileStatement[111,163]
        test: Identifier[118,119] name="x"
        body: BlockStatement[121,163]
          body[0]: IfStatement[125,149]
            test: Identifier[129,130] name="y"
            consequent: BlockStatement[132,149]
              body: ThrowStatement[137,145]
                argument: Identifier[143,144] name="x"
          body[1]: ThrowStatement[152,160]
            argument: Identifier[158,159] name="x"
      body[1]: ThrowStatement[165,173]
        argument: Identifier[171,172] name="y"
  body[2]: FunctionDeclaration[176,265]
    id: Identifier[185,186] name="h"
    params[0]: Identifier[187,188] name="a"
    params[1]: Identifier[190,191] name="c"
    body: BlockStatement[193,265]
      body: SwitchStatement[196,263]
        discriminant: Identifier[204,205] name="a"
        cases: SwitchCase[211,260]
          test: Literal[216,217] value=3 raw="3"
          consequent: BlockStatement[219,260]
            body: ForOfStatement[224,256]
              left: VariableDeclaration[229,234] kind="var"
                declarations: VariableDeclarator[233,234]
                  id: Identifier[233,234] name="b"
              right: Identifier[238,239] name="c"
              body: ExpressionStatement[241,256]
                expression: CallExpression[241,255]
                  callee: MemberExpression[241,252]
                    object: Identifier[241,248] name="console"
                    property: Identifier[249,252] name="log"
                  arguments: Identifier[253,254] name="b"
  body[3]: ExpressionStatement[266,290]
    expression: CallExpression[266,289]
      callee: MemberExpression[266,277]
        object: Identifier[266,273] name="console"
        property: Identifier[274,277] name="log"
      arguments: CallExpression[278,288]
        callee: Identifier[278,279] name="f"
        arguments[0]: Literal[280,281] value=2 raw="2"
        arguments[1]: Literal[283,284] value=0 raw="0"
        arguments[2]: Literal[286,287] value=0 raw="0"
  body[4]: TryStatement[291,339]
    block: BlockStatement[295,308]
      body: ExpressionStatement[298,306]
        expression: CallExpression[298,305]
          callee: Identifier[298,299] name="g"
          arguments[0]: Literal[300,301] value=1 raw="1"
          arguments[1]: Literal[303,304] value=0 raw="0"
    handler: CatchClause[309,339]
      param: Identifier[316,317] name="e"
      body: BlockStatement[319,339]
        body: ExpressionStatement[322,337]
          expression: CallExpression[322,336]
            callee: MemberExpression[322,333]
              object: Identifier[322,329] name="console"
              property: Identifier[330,333] name="log"
            arguments: Identifier[334,335] name="e"
  body[5]: ExpressionStatement[340,350]
    expression: CallExpression[340,349]
      callee: Identifier[340,341] name="h"
      arguments[0]: Literal[342,343] value=3 raw="3"
      arguments[1]: ArrayExpression[345,348]
        elements: Literal[346,347] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function f(x, a, b) {
  while (x--) {
    if (a) continue;
    if (b) continue;
  }
  return x;
}
function g(x, y) {
  while (x) {
    if (y) {
      throw x;
    }
    throw x;
  }
  throw y;
}
function h(a, c) {
  switch (a) {
    case 3:
    {
      for (var b of c) console.log(b);
    }
  }
}
console.log(f(2, 0, 0));
try {
  g(1, 0);
} catch (e) {
  console.log(e);
}
h(3, [4]);
```

## prints {"mode":"minify"}: code

```
function f(x,a,b){while(x--){if(a)continue;if(b)continue}return x}function g(x,y){while(x){if(y){throw x}throw x}throw y}function h(a,c){switch(a){case 3:{for(var b of c)console.log(b)}}}console.log(f(2,0,0));try{g(1,0)}catch(e){console.log(e)}h(3,[4]);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function f(x,a,b){for(;x--;)a||b;return x}function g(x,y){for(;x;){throw x}throw y}function h(a,c){if(a===3)for(var b of c)console.log(b)}console.log(f(2,0,0));try{g(1,0)}catch(e){console.log(e)}h(3,[4]);
```

## prints {"mode":"copy"}: code

```
function f(x, a, b) {
	while (x--) {
		if (a) continue;
		if (b) continue;
	}
	return x;
}
function g(x, y) {
	while (x) {
		if (y) {
			throw x;
		}
		throw x;
	}
	throw y;
}
function h(a, c) {
	switch (a) {
		case 3: {
			for (var b of c) console.log(b);
		}
	}
}
console.log(f(2, 0, 0));
try {
	g(1, 0);
} catch (e) {
	console.log(e);
}
h(3, [4]);

```
