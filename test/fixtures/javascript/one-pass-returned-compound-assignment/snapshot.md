## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] var[20,23] name[24,25] =[26,27] ++/--[28,30] name[30,31] ;[31,32] return[34,40] name[41,42] _=[43,45] name[46,47] ;[47,48] }[49,50] function[51,59] name[60,65] ([65,66] name[66,67] ,[67,68] name[69,70] )[70,71] {[72,73] return[75,81] name[82,83] &&[84,86] ([87,88] name[88,89] _=[90,93] num[94,95] )[95,96] ;[96,97] }[98,99] function[100,108] name[109,113] ([113,114] name[114,115] ,[115,116] name[117,118] )[118,119] {[120,121] return[123,129] name[130,131] ?[132,133] ([134,135] name[135,136] _=[137,139] num[140,141] )[141,142] :[143,144] ([145,146] name[146,147] _=[148,150] num[151,152] )[152,153] ;[153,154] }[155,156] function[157,165] name[166,170] ([170,171] name[171,172] )[172,173] {[174,175] return[177,183] name[184,185] _=[186,188] name[189,195] ([195,196] name[196,197] )[197,198] ;[198,199] }[200,201] var[202,205] name[206,212] =[213,214] function[215,223] ([224,225] name[225,226] )[226,227] {[228,229] return[231,237] name[238,239] _=[240,242] name[243,244] ;[244,245] }[246,247] ;[247,248] function[249,257] name[258,262] ([262,263] name[263,264] )[264,265] {[266,267] try[269,272] {[273,274] return[277,283] name[284,285] _=[286,288] num[289,290] ;[290,291] }[293,294] finally[295,302] {[303,304] name[307,314] .[314,315] name[315,318] ([318,319] string[319,328|320,327]="finally" ,[328,329] name[330,331] )[331,332] ;[332,333] }[335,336] }[337,338] function[339,347] name[348,352] ([352,353] name[353,354] )[354,355] {[356,357] var[359,362] name[363,366] =[367,368] function[369,377] ([378,379] )[379,380] {[381,382] return[385,391] name[392,393] ;[393,394] }[396,397] ;[397,398] return[400,406] name[407,408] _=[409,411] num[412,413] ,[413,414] name[415,418] ([418,419] )[419,420] ;[420,421] }[422,423] function[424,432] name[433,439] ([439,440] name[440,441] )[441,442] {[443,444] name[446,455] [[455,456] num[456,457] ][457,458] =[459,460] num[461,462] ;[462,463] return[465,471] name[472,473] _=[474,476] num[477,478] ;[478,479] }[480,481] name[482,489] .[489,490] name[490,493] ([493,494] name[494,498] ([498,499] num[499,500] )[500,501] ,[501,502] name[503,508] ([508,509] num[509,510] ,[510,511] num[512,513] )[513,514] ,[514,515] name[516,520] ([520,521] num[521,522] ,[522,523] num[524,525] )[525,526] ,[526,527] name[528,532] ([532,533] string[533,536|534,535]="a" )[536,537] ,[537,538] name[539,545] ([545,546] num[546,547] )[547,548] )[548,549] ;[549,550] name[551,558] .[558,559] name[559,562] ([562,563] name[563,567] ([567,568] num[568,569] )[569,570] ,[570,571] name[572,576] ([576,577] num[577,578] )[578,579] ,[579,580] name[581,587] ([587,588] num[588,589] )[589,590] )[590,591] ;[591,592] end=593
```

## parses: tree

```
Program[0,593] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,13] name="step"
    params: Identifier[14,15] name="x"
    body: BlockStatement[17,50]
      body[0]: VariableDeclaration[20,32] kind="var"
        declarations: VariableDeclarator[24,31]
          id: Identifier[24,25] name="i"
          init: UpdateExpression[28,31] prefix operator="++"
            argument: Identifier[30,31] name="x"
      body[1]: ReturnStatement[34,48]
        argument: AssignmentExpression[41,47] operator="+="
          left: Identifier[41,42] name="x"
          right: Identifier[46,47] name="i"
  body[1]: FunctionDeclaration[51,99]
    id: Identifier[60,65] name="shift"
    params[0]: Identifier[66,67] name="a"
    params[1]: Identifier[69,70] name="b"
    body: BlockStatement[72,99]
      body: ReturnStatement[75,97]
        argument: LogicalExpression[82,96] operator="&&"
          left: Identifier[82,83] name="a"
          right: AssignmentExpression[88,95] operator=">>="
            left: Identifier[88,89] name="b"
            right: Literal[94,95] value=1 raw="1"
  body[2]: FunctionDeclaration[100,156]
    id: Identifier[109,113] name="pick"
    params[0]: Identifier[114,115] name="c"
    params[1]: Identifier[117,118] name="b"
    body: BlockStatement[120,156]
      body: ReturnStatement[123,154]
        argument: ConditionalExpression[130,153]
          test: Identifier[130,131] name="c"
          consequent: AssignmentExpression[135,141] operator="+="
            left: Identifier[135,136] name="b"
            right: Literal[140,141] value=1 raw="1"
          alternate: AssignmentExpression[146,152] operator="-="
            left: Identifier[146,147] name="b"
            right: Literal[151,152] value=1 raw="1"
  body[3]: FunctionDeclaration[157,201]
    id: Identifier[166,170] name="call"
    params: Identifier[171,172] name="s"
    body: BlockStatement[174,201]
      body: ReturnStatement[177,199]
        argument: AssignmentExpression[184,198] operator="+="
          left: Identifier[184,185] name="s"
          right: CallExpression[189,198]
            callee: Identifier[189,195] name="String"
            arguments: Identifier[196,197] name="s"
  body[4]: VariableDeclaration[202,248] kind="var"
    declarations: VariableDeclarator[206,247]
      id: Identifier[206,212] name="square"
      init: FunctionExpression[215,247]
        params: Identifier[225,226] name="n"
        body: BlockStatement[228,247]
          body: ReturnStatement[231,245]
            argument: AssignmentExpression[238,244] operator="*="
              left: Identifier[238,239] name="n"
              right: Identifier[243,244] name="n"
  body[5]: FunctionDeclaration[249,338]
    id: Identifier[258,262] name="kept"
    params: Identifier[263,264] name="n"
    body: BlockStatement[266,338]
      body: TryStatement[269,336]
        block: BlockStatement[273,294]
          body: ReturnStatement[277,291]
            argument: AssignmentExpression[284,290] operator="+="
              left: Identifier[284,285] name="n"
              right: Literal[289,290] value=1 raw="1"
        finalizer: BlockStatement[303,336]
          body: ExpressionStatement[307,333]
            expression: CallExpression[307,332]
              callee: MemberExpression[307,318]
                object: Identifier[307,314] name="console"
                property: Identifier[315,318] name="log"
              arguments[0]: Literal[319,328] value="finally" raw="\"finally\""
              arguments[1]: Identifier[330,331] name="n"
  body[6]: FunctionDeclaration[339,423]
    id: Identifier[348,352] name="read"
    params: Identifier[353,354] name="n"
    body: BlockStatement[356,423]
      body[0]: VariableDeclaration[359,398] kind="var"
        declarations: VariableDeclarator[363,397]
          id: Identifier[363,366] name="get"
          init: FunctionExpression[369,397]
            body: BlockStatement[381,397]
              body: ReturnStatement[385,394]
                argument: Identifier[392,393] name="n"
      body[1]: ReturnStatement[400,421]
        argument: SequenceExpression[407,420]
          expressions[0]: AssignmentExpression[407,413] operator="+="
            left: Identifier[407,408] name="n"
            right: Literal[412,413] value=1 raw="1"
          expressions[1]: CallExpression[415,420]
            callee: Identifier[415,418] name="get"
  body[7]: FunctionDeclaration[424,481]
    id: Identifier[433,439] name="mapped"
    params: Identifier[440,441] name="n"
    body: BlockStatement[443,481]
      body[0]: ExpressionStatement[446,463]
        expression: AssignmentExpression[446,462] operator="="
          left: MemberExpression[446,458] computed
            object: Identifier[446,455] name="arguments"
            property: Literal[456,457] value=0 raw="0"
          right: Literal[461,462] value=5 raw="5"
      body[1]: ReturnStatement[465,479]
        argument: AssignmentExpression[472,478] operator="+="
          left: Identifier[472,473] name="n"
          right: Literal[477,478] value=1 raw="1"
  body[8]: ExpressionStatement[482,550]
    expression: CallExpression[482,549]
      callee: MemberExpression[482,493]
        object: Identifier[482,489] name="console"
        property: Identifier[490,493] name="log"
      arguments[0]: CallExpression[494,501]
        callee: Identifier[494,498] name="step"
        arguments: Literal[499,500] value=1 raw="1"
      arguments[1]: CallExpression[503,514]
        callee: Identifier[503,508] name="shift"
        arguments[0]: Literal[509,510] value=1 raw="1"
        arguments[1]: Literal[512,513] value=8 raw="8"
      arguments[2]: CallExpression[516,526]
        callee: Identifier[516,520] name="pick"
        arguments[0]: Literal[521,522] value=0 raw="0"
        arguments[1]: Literal[524,525] value=4 raw="4"
      arguments[3]: CallExpression[528,537]
        callee: Identifier[528,532] name="call"
        arguments: Literal[533,536] value="a" raw="\"a\""
      arguments[4]: CallExpression[539,548]
        callee: Identifier[539,545] name="square"
        arguments: Literal[546,547] value=3 raw="3"
  body[9]: ExpressionStatement[551,592]
    expression: CallExpression[551,591]
      callee: MemberExpression[551,562]
        object: Identifier[551,558] name="console"
        property: Identifier[559,562] name="log"
      arguments[0]: CallExpression[563,570]
        callee: Identifier[563,567] name="kept"
        arguments: Literal[568,569] value=1 raw="1"
      arguments[1]: CallExpression[572,579]
        callee: Identifier[572,576] name="read"
        arguments: Literal[577,578] value=1 raw="1"
      arguments[2]: CallExpression[581,590]
        callee: Identifier[581,587] name="mapped"
        arguments: Literal[588,589] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function step(x) {
  var i = ++x;
  return x += i;
}
function shift(a, b) {
  return a && (b >>= 1);
}
function pick(c, b) {
  return c ? b += 1 : b -= 1;
}
function call(s) {
  return s += String(s);
}
var square =
  function(n) {
    return n *= n;
  };
function kept(n) {
  try {
    return n += 1;
  } finally {
    console.log("finally", n);
  }
}
function read(n) {
  var get =
    function() {
      return n;
    };
  return n += 1, get();
}
function mapped(n) {
  arguments[0] = 5;
  return n += 1;
}
console.log(step(1), shift(1, 8), pick(0, 4), call("a"), square(3));
console.log(kept(1), read(1), mapped(1));
```

## prints {"mode":"minify"}: code

```
function step(x){var i=++x;return x+=i}function shift(a,b){return a&&(b>>=1)}function pick(c,b){return c?b+=1:b-=1}function call(s){return s+=String(s)}var square=function(n){return n*=n};function kept(n){try{return n+=1}finally{console.log("finally",n)}}function read(n){var get=function(){return n};return n+=1,get()}function mapped(n){arguments[0]=5;return n+=1}console.log(step(1),shift(1,8),pick(0,4),call("a"),square(3));console.log(kept(1),read(1),mapped(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(x){var i=++x;return x+i}(1),function(b){return b>>1}(8),function(b){return b-1}(4),function(s){return s+String(s)}("a"),function(n){return n*n}(3)),console.log(function(n){try{return n+=1}finally{console.log("finally",n)}}(1),function(n){return n+=1,n}(1),function(n){return arguments[0]=5,n+=1}(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function step(x){var i=++x;return x+i}function shift(a,b){return a&&b>>1}function pick(c,b){return c?b+1:b-1}function call(s){return s+String(s)}var square=function(n){return n*n};function kept(n){try{return n+=1}finally{console.log("finally",n)}}function read(n){return n+=1,n}function mapped(n){return arguments[0]=5,n+=1}console.log(step(1),shift(1,8),pick(0,4),call("a"),square(3)),console.log(kept(1),read(1),mapped(1));
```

## prints {"mode":"copy"}: code

```
function step(x) {
	var i = ++x;
	return x += i;
}
function shift(a, b) {
	return a && (b >>= 1);
}
function pick(c, b) {
	return c ? (b += 1) : (b -= 1);
}
function call(s) {
	return s += String(s);
}
var square = function (n) {
	return n *= n;
};
function kept(n) {
	try {
		return n += 1;
	} finally {
		console.log("finally", n);
	}
}
function read(n) {
	var get = function () {
		return n;
	};
	return n += 1, get();
}
function mapped(n) {
	arguments[0] = 5;
	return n += 1;
}
console.log(step(1), shift(1, 8), pick(0, 4), call("a"), square(3));
console.log(kept(1), read(1), mapped(1));

```
