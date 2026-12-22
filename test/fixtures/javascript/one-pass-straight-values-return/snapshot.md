## tokenizes: tokens

```
comment[0,71|2,71|0,2]// comment[72,139|74,139|72,74]// var[140,143] name[144,145] =[146,147] num[148,149] ;[149,150] name[151,152] =[153,154] num[155,156] /[157,158] name[159,160] ;[160,161] name[162,169] .[169,170] name[170,173] ([173,174] name[174,175] )[175,176] ;[176,177] var[178,181] name[182,183] =[184,185] num[186,187] ;[187,188] name[189,190] ++/--[190,192] ;[192,193] name[194,195] _=[196,198] num[199,200] ;[200,201] name[202,209] .[209,210] name[210,213] ([213,214] name[214,215] )[215,216] ;[216,217] function[218,226] name[227,233] ([233,234] )[234,235] {[236,237] var[239,242] name[243,244] =[245,246] num[247,248] ;[248,249] return[251,257] ([258,259] name[259,260] =[261,262] num[263,264] /[265,266] name[267,268] )[268,269] ;[269,270] }[271,272] function[273,281] name[282,287] ([287,288] )[288,289] {[290,291] var[293,296] name[297,298] =[299,300] num[301,302] ;[302,303] throw[305,310] ([311,312] name[312,313] =[314,315] name[316,317] *[318,319] num[320,321] )[321,322] ;[322,323] }[324,325] function[326,334] name[335,339] ([339,340] )[340,341] {[342,343] var[345,348] name[349,350] =[351,352] num[353,354] ;[354,355] try[357,360] {[361,362] return[365,371] ([372,373] name[373,374] =[375,376] num[377,378] )[378,379] ;[379,380] }[382,383] finally[384,391] {[392,393] name[396,403] .[403,404] name[404,407] ([407,408] name[408,409] )[409,410] ;[410,411] }[413,414] }[415,416] function[417,425] *[425,426] name[427,432] ([432,433] )[433,434] {[435,436] var[438,441] name[442,443] =[444,445] num[446,447] ;[447,448] name[450,455] name[456,457] ;[457,458] return[460,466] ([467,468] name[468,469] =[470,471] name[472,473] +/-[474,475] num[476,477] )[477,478] ;[478,479] }[480,481] var[482,485] name[486,488] =[489,490] name[491,496] ([496,497] )[497,498] ;[498,499] name[500,507] .[507,508] name[508,511] ([511,512] name[512,518] ([518,519] )[519,520] ,[520,521] name[522,528] ([528,529] )[529,530] ,[530,531] name[532,536] ([536,537] )[537,538] ,[538,539] name[540,542] .[542,543] name[543,547] ([547,548] )[548,549] .[549,550] name[550,555] ,[555,556] name[557,559] .[559,560] name[560,564] ([564,565] )[565,566] .[566,567] name[567,572] )[572,573] ;[573,574] try[575,578] {[579,580] name[582,587] ([587,588] )[588,589] ;[589,590] }[591,592] catch[593,598] ([599,600] name[600,601] )[601,602] {[603,604] name[606,613] .[613,614] name[614,617] ([617,618] name[618,619] )[619,620] ;[620,621] }[622,623] end=624
```

## parses: tree

```
Program[0,624] sourceType="module"
  body[0]: VariableDeclaration[140,150] kind="var"
    declarations: VariableDeclarator[144,149]
      id: Identifier[144,145] name="a"
      init: Literal[148,149] value=2 raw="2"
  body[1]: ExpressionStatement[151,161]
    expression: AssignmentExpression[151,160] operator="="
      left: Identifier[151,152] name="a"
      right: BinaryExpression[155,160] operator="/"
        left: Literal[155,156] value=3 raw="3"
        right: Identifier[159,160] name="a"
  body[2]: ExpressionStatement[162,177]
    expression: CallExpression[162,176]
      callee: MemberExpression[162,173]
        object: Identifier[162,169] name="console"
        property: Identifier[170,173] name="log"
      arguments: Identifier[174,175] name="a"
  body[3]: VariableDeclaration[178,188] kind="var"
    declarations: VariableDeclarator[182,187]
      id: Identifier[182,183] name="c"
      init: Literal[186,187] value=1 raw="1"
  body[4]: ExpressionStatement[189,193]
    expression: UpdateExpression[189,192] operator="++"
      argument: Identifier[189,190] name="c"
  body[5]: ExpressionStatement[194,201]
    expression: AssignmentExpression[194,200] operator="+="
      left: Identifier[194,195] name="c"
      right: Literal[199,200] value=2 raw="2"
  body[6]: ExpressionStatement[202,217]
    expression: CallExpression[202,216]
      callee: MemberExpression[202,213]
        object: Identifier[202,209] name="console"
        property: Identifier[210,213] name="log"
      arguments: Identifier[214,215] name="c"
  body[7]: FunctionDeclaration[218,272]
    id: Identifier[227,233] name="divide"
    body: BlockStatement[236,272]
      body[0]: VariableDeclaration[239,249] kind="var"
        declarations: VariableDeclarator[243,248]
          id: Identifier[243,244] name="b"
          init: Literal[247,248] value=2 raw="2"
      body[1]: ReturnStatement[251,270]
        argument: AssignmentExpression[259,268] operator="="
          left: Identifier[259,260] name="b"
          right: BinaryExpression[263,268] operator="/"
            left: Literal[263,264] value=3 raw="3"
            right: Identifier[267,268] name="b"
  body[8]: FunctionDeclaration[273,325]
    id: Identifier[282,287] name="scale"
    body: BlockStatement[290,325]
      body[0]: VariableDeclaration[293,303] kind="var"
        declarations: VariableDeclarator[297,302]
          id: Identifier[297,298] name="b"
          init: Literal[301,302] value=2 raw="2"
      body[1]: ThrowStatement[305,323]
        argument: AssignmentExpression[312,321] operator="="
          left: Identifier[312,313] name="b"
          right: BinaryExpression[316,321] operator="*"
            left: Identifier[316,317] name="b"
            right: Literal[320,321] value=3 raw="3"
  body[9]: FunctionDeclaration[326,416]
    id: Identifier[335,339] name="kept"
    body: BlockStatement[342,416]
      body[0]: VariableDeclaration[345,355] kind="var"
        declarations: VariableDeclarator[349,354]
          id: Identifier[349,350] name="b"
          init: Literal[353,354] value=2 raw="2"
      body[1]: TryStatement[357,414]
        block: BlockStatement[361,383]
          body: ReturnStatement[365,380]
            argument: AssignmentExpression[373,378] operator="="
              left: Identifier[373,374] name="b"
              right: Literal[377,378] value=3 raw="3"
        finalizer: BlockStatement[392,414]
          body: ExpressionStatement[396,411]
            expression: CallExpression[396,410]
              callee: MemberExpression[396,407]
                object: Identifier[396,403] name="console"
                property: Identifier[404,407] name="log"
              arguments: Identifier[408,409] name="b"
  body[10]: FunctionDeclaration[417,481] generator
    id: Identifier[427,432] name="steps"
    body: BlockStatement[435,481]
      body[0]: VariableDeclaration[438,448] kind="var"
        declarations: VariableDeclarator[442,447]
          id: Identifier[442,443] name="b"
          init: Literal[446,447] value=1 raw="1"
      body[1]: ExpressionStatement[450,458]
        expression: YieldExpression[450,457]
          argument: Identifier[456,457] name="b"
      body[2]: ReturnStatement[460,479]
        argument: AssignmentExpression[468,477] operator="="
          left: Identifier[468,469] name="b"
          right: BinaryExpression[472,477] operator="+"
            left: Identifier[472,473] name="b"
            right: Literal[476,477] value=1 raw="1"
  body[11]: VariableDeclaration[482,499] kind="var"
    declarations: VariableDeclarator[486,498]
      id: Identifier[486,488] name="it"
      init: CallExpression[491,498]
        callee: Identifier[491,496] name="steps"
  body[12]: ExpressionStatement[500,574]
    expression: CallExpression[500,573]
      callee: MemberExpression[500,511]
        object: Identifier[500,507] name="console"
        property: Identifier[508,511] name="log"
      arguments[0]: CallExpression[512,520]
        callee: Identifier[512,518] name="divide"
      arguments[1]: CallExpression[522,530]
        callee: Identifier[522,528] name="divide"
      arguments[2]: CallExpression[532,538]
        callee: Identifier[532,536] name="kept"
      arguments[3]: MemberExpression[540,555]
        object: CallExpression[540,549]
          callee: MemberExpression[540,547]
            object: Identifier[540,542] name="it"
            property: Identifier[543,547] name="next"
        property: Identifier[550,555] name="value"
      arguments[4]: MemberExpression[557,572]
        object: CallExpression[557,566]
          callee: MemberExpression[557,564]
            object: Identifier[557,559] name="it"
            property: Identifier[560,564] name="next"
        property: Identifier[567,572] name="value"
  body[13]: TryStatement[575,623]
    block: BlockStatement[579,592]
      body: ExpressionStatement[582,590]
        expression: CallExpression[582,589]
          callee: Identifier[582,587] name="scale"
    handler: CatchClause[593,623]
      param: Identifier[600,601] name="e"
      body: BlockStatement[603,623]
        body: ExpressionStatement[606,621]
          expression: CallExpression[606,620]
            callee: MemberExpression[606,617]
              object: Identifier[606,613] name="console"
              property: Identifier[614,617] name="log"
            arguments: Identifier[618,619] name="e"
```

## prints {"mode":"beautify"}: code

```
var a = 2;
a = 3 / a;
console.log(a);
var c = 1;
c++;
c += 2;
console.log(c);
function divide() {
  var b = 2;
  return b = 3 / b;
}
function scale() {
  var b = 2;
  throw b = b * 3;
}
function kept() {
  var b = 2;
  try {
    return b = 3;
  } finally {
    console.log(b);
  }
}
function* steps() {
  var b = 1;
  yield b;
  return b = b + 1;
}
var it = steps();
console.log(divide(), divide(), kept(), it.next().value, it.next().value);
try {
  scale();
} catch (e) {
  console.log(e);
}
```

## prints {"mode":"minify"}: code

```
var a=2;a=3/a;console.log(a);var c=1;c++;c+=2;console.log(c);function divide(){var b=2;return b=3/b}function scale(){var b=2;throw b=b*3}function kept(){var b=2;try{return b=3}finally{console.log(b)}}function*steps(){var b=1;yield b;return b=b+1}var it=steps();console.log(divide(),divide(),kept(),it.next().value,it.next().value);try{scale()}catch(e){console.log(e)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1.5),console.log(4);function divide(){return 3/2}var it=function*(){return yield 1,2}();console.log(divide(),divide(),function(){var b=2;try{return b=3}finally{console.log(b)}}(),it.next().value,it.next().value);try{throw 6}catch(e){console.log(e)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=2;a=3/a,console.log(a);var c=1;c++,c+=2,console.log(c);function divide(){return 3/2}function scale(){throw 6}function kept(){var b=2;try{return b=3}finally{console.log(b)}}function*steps(){return yield 1,2}var it=steps();console.log(divide(),divide(),kept(),it.next().value,it.next().value);try{scale()}catch(e){console.log(e)}
```

## prints {"mode":"copy"}: code

```
// A local each write sets to a known value folds through a `return` or
// `throw` setting it, and at a private top level as in a function.
var a = 2;
a = 3 / a;
console.log(a);
var c = 1;
c++;
c += 2;
console.log(c);
function divide() {
	var b = 2;
	return (b = 3 / b);
}
function scale() {
	var b = 2;
	throw (b = b * 3);
}
function kept() {
	var b = 2;
	try {
		return (b = 3);
	} finally {
		console.log(b);
	}
}
function* steps() {
	var b = 1;
	yield b;
	return (b = b + 1);
}
var it = steps();
console.log(divide(), divide(), kept(), it.next().value, it.next().value);
try {
	scale();
} catch (e) {
	console.log(e);
}

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
console.log(1.5),console.log(4);function t(){return 3/2}var n=function*(){return yield 1,2}();console.log(t(),t(),function(){var e=2;try{return e=3}finally{console.log(e)}}(),n.next().value,n.next().value);try{throw 6}catch(e){console.log(e)}
```
