## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,15] )[15,16] {[17,18] var[20,23] name[24,28] =[29,30] false[31,36] ;[36,37] if[39,41] ([42,43] !/~[43,44] ([44,45] name[45,49] ||[50,52] name[53,57] .[57,58] name[58,62] ==/!=/===/!==[63,66] string[67,74|68,73]="admin" )[74,75] )[75,76] name[77,84] .[84,85] name[85,88] ([88,89] string[89,97|90,96]="denied" )[97,98] ;[98,99] name[101,108] .[108,109] name[109,112] ([112,113] string[113,122|114,121]="checked" )[122,123] ;[123,124] }[125,126] )[126,127] ([127,128] {[128,129] name[130,134] :[134,135] string[136,143|137,142]="admin" }[144,145] )[145,146] ;[146,147] ([148,149] function[149,157] ([158,159] name[159,160] ,[160,161] name[162,163] )[163,164] {[165,166] if[168,170] ([171,172] !/~[172,173] ([173,174] name[174,175] ==/!=/===/!==[176,179] num[180,181] &&[182,184] name[185,186] ([186,187] )[187,188] ==/!=/===/!==[189,192] num[193,194] )[194,195] )[195,196] name[197,204] .[204,205] name[205,208] ([208,209] string[209,213|210,212]="in" ,[213,214] name[215,216] )[216,217] ;[217,218] name[220,227] .[227,228] name[228,231] ([231,232] string[232,240|233,239]="called" )[240,241] ;[241,242] }[243,244] )[244,245] ([245,246] name[246,250] .[250,251] name[251,257] ([257,258] )[258,259] </>/<=/>=[260,261] num[262,263] ,[263,264] function[265,273] ([274,275] )[275,276] {[277,278] return[280,286] num[287,288] ;[288,289] }[290,291] )[291,292] ;[292,293] function[294,302] name[303,308] ([308,309] name[309,310] ,[310,311] name[312,313] )[313,314] {[315,316] var[318,321] name[322,323] =[324,325] false[326,331] ;[331,332] ([334,335] name[335,336] ==/!=/===/!==[337,340] num[341,342] ||[343,345] name[346,347] ||[348,350] name[351,352] ==/!=/===/!==[353,356] num[357,358] )[358,359] &&[360,362] name[363,370] .[370,371] name[371,374] ([374,375] string[375,382|376,381]="chain" ,[382,383] name[384,385] ,[385,386] name[387,388] )[388,389] ;[389,390] }[391,392] name[393,398] ([398,399] num[399,400] )[400,401] ;[401,402] name[403,408] ([408,409] num[409,410] ,[410,411] num[412,413] )[413,414] ;[414,415] name[416,421] ([421,422] num[422,423] ,[423,424] num[425,426] )[426,427] ;[427,428] end=429
```

## parses: tree

```
Program[0,429] sourceType="module"
  body[0]: ExpressionStatement[0,147]
    expression: CallExpression[0,146]
      callee: FunctionExpression[1,126]
        params: Identifier[11,15] name="user"
        body: BlockStatement[17,126]
          body[0]: VariableDeclaration[20,37] kind="var"
            declarations: VariableDeclarator[24,36]
              id: Identifier[24,28] name="FLAG"
              init: Literal[31,36] value=false raw="false"
          body[1]: IfStatement[39,99]
            test: UnaryExpression[43,75] prefix operator="!"
              argument: LogicalExpression[45,74] operator="||"
                left: Identifier[45,49] name="FLAG"
                right: BinaryExpression[53,74] operator="==="
                  left: MemberExpression[53,62]
                    object: Identifier[53,57] name="user"
                    property: Identifier[58,62] name="role"
                  right: Literal[67,74] value="admin" raw="\"admin\""
            consequent: ExpressionStatement[77,99]
              expression: CallExpression[77,98]
                callee: MemberExpression[77,88]
                  object: Identifier[77,84] name="console"
                  property: Identifier[85,88] name="log"
                arguments: Literal[89,97] value="denied" raw="\"denied\""
          body[2]: ExpressionStatement[101,124]
            expression: CallExpression[101,123]
              callee: MemberExpression[101,112]
                object: Identifier[101,108] name="console"
                property: Identifier[109,112] name="log"
              arguments: Literal[113,122] value="checked" raw="\"checked\""
      arguments: ObjectExpression[128,145]
        properties: Property[130,143] kind="init"
          key: Identifier[130,134] name="role"
          value: Literal[136,143] value="admin" raw="\"admin\""
  body[1]: ExpressionStatement[148,293]
    expression: CallExpression[148,292]
      callee: FunctionExpression[149,244]
        params[0]: Identifier[159,160] name="b"
        params[1]: Identifier[162,163] name="g"
        body: BlockStatement[165,244]
          body[0]: IfStatement[168,218]
            test: UnaryExpression[172,195] prefix operator="!"
              argument: LogicalExpression[174,194] operator="&&"
                left: BinaryExpression[174,181] operator="!=="
                  left: Identifier[174,175] name="b"
                  right: Literal[180,181] value=1 raw="1"
                right: BinaryExpression[185,194] operator="!=="
                  left: CallExpression[185,188]
                    callee: Identifier[185,186] name="g"
                  right: Literal[193,194] value=1 raw="1"
            consequent: ExpressionStatement[197,218]
              expression: CallExpression[197,217]
                callee: MemberExpression[197,208]
                  object: Identifier[197,204] name="console"
                  property: Identifier[205,208] name="log"
                arguments[0]: Literal[209,213] value="in" raw="\"in\""
                arguments[1]: Identifier[215,216] name="b"
          body[1]: ExpressionStatement[220,242]
            expression: CallExpression[220,241]
              callee: MemberExpression[220,231]
                object: Identifier[220,227] name="console"
                property: Identifier[228,231] name="log"
              arguments: Literal[232,240] value="called" raw="\"called\""
      arguments[0]: BinaryExpression[246,263] operator=">"
        left: CallExpression[246,259]
          callee: MemberExpression[246,257]
            object: Identifier[246,250] name="Math"
            property: Identifier[251,257] name="random"
        right: Literal[262,263] value=2 raw="2"
      arguments[1]: FunctionExpression[265,291]
        body: BlockStatement[277,291]
          body: ReturnStatement[280,289]
            argument: Literal[287,288] value=0 raw="0"
  body[2]: FunctionDeclaration[294,392]
    id: Identifier[303,308] name="chain"
    params[0]: Identifier[309,310] name="y"
    params[1]: Identifier[312,313] name="z"
    body: BlockStatement[315,392]
      body[0]: VariableDeclaration[318,332] kind="var"
        declarations: VariableDeclarator[322,331]
          id: Identifier[322,323] name="F"
          init: Literal[326,331] value=false raw="false"
      body[1]: ExpressionStatement[334,390]
        expression: LogicalExpression[334,389] operator="&&"
          left: LogicalExpression[335,358] operator="||"
            left: LogicalExpression[335,347] operator="||"
              left: BinaryExpression[335,342] operator="==="
                left: Identifier[335,336] name="y"
                right: Literal[341,342] value=1 raw="1"
              right: Identifier[346,347] name="F"
            right: BinaryExpression[351,358] operator="==="
              left: Identifier[351,352] name="z"
              right: Literal[357,358] value=2 raw="2"
          right: CallExpression[363,389]
            callee: MemberExpression[363,374]
              object: Identifier[363,370] name="console"
              property: Identifier[371,374] name="log"
            arguments[0]: Literal[375,382] value="chain" raw="\"chain\""
            arguments[1]: Identifier[384,385] name="y"
            arguments[2]: Identifier[387,388] name="z"
  body[3]: ExpressionStatement[393,402]
    expression: CallExpression[393,401]
      callee: Identifier[393,398] name="chain"
      arguments: Literal[399,400] value=1 raw="1"
  body[4]: ExpressionStatement[403,415]
    expression: CallExpression[403,414]
      callee: Identifier[403,408] name="chain"
      arguments[0]: Literal[409,410] value=0 raw="0"
      arguments[1]: Literal[412,413] value=0 raw="0"
  body[5]: ExpressionStatement[416,428]
    expression: CallExpression[416,427]
      callee: Identifier[416,421] name="chain"
      arguments[0]: Literal[422,423] value=0 raw="0"
      arguments[1]: Literal[425,426] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  function(user) {
    var FLAG = false;
    if (!(FLAG || user.role === "admin")) console.log("denied");
    console.log("checked");
  }
)({ role: "admin" });
(
  function(b, g) {
    if (!(b !== 1 && g() !== 1)) console.log("in", b);
    console.log("called");
  }
)(
  Math.random() > 2,
  function() {
    return 0;
  }
);
function chain(y, z) {
  var F = false;
  (y === 1 || F || z === 2) && console.log("chain", y, z);
}
chain(1);
chain(0, 0);
chain(0, 2);
```

## prints {"mode":"minify"}: code

```
(function(user){var FLAG=false;if(!(FLAG||user.role==="admin"))console.log("denied");console.log("checked")})({role:"admin"});(function(b,g){if(!(b!==1&&g()!==1))console.log("in",b);console.log("called")})(Math.random()>2,function(){return 0});function chain(y,z){var F=false;(y===1||F||z===2)&&console.log("chain",y,z)}chain(1);chain(0,0);chain(0,2);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
0&&console.log("denied"),console.log("checked"),function(n){n!==1||console.log("in",n),console.log("called")}(Math.random()>2);function chain(n,o){(n===1||o===2)&&console.log("chain",n,o)}chain(1),chain(0,0),chain(0,2);
```

## prints {"mode":"copy"}: code

```
(function (user) {
	var FLAG = false;
	if (!(FLAG || user.role === "admin")) console.log("denied");
	console.log("checked");
})({ role: "admin" });
(function (b, g) {
	if (!(b !== 1 && g() !== 1)) console.log("in", b);
	console.log("called");
})(Math.random() > 2, function () {
	return 0;
});
function chain(y, z) {
	var F = false;
	(y === 1 || F || z === 2) && console.log("chain", y, z);
}
chain(1);
chain(0, 0);
chain(0, 2);

```
