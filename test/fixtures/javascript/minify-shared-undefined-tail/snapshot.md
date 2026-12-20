## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] return[21,27] name[28,35] .[35,36] name[36,39] ([39,40] string[40,46|41,45]="test" )[46,47] ?[48,49] void[50,54] num[55,56] :[57,58] void[59,63] num[64,65] ;[65,66] }[67,68] function[70,78] name[79,86] ([86,87] name[87,91] )[91,92] {[93,94] return[96,102] name[103,107] ?[108,109] void[110,114] name[115,122] .[122,123] name[123,126] ([126,127] string[127,133|128,132]="left" )[133,134] :[135,136] void[137,141] name[142,149] .[149,150] name[150,153] ([153,154] string[154,161|155,160]="right" )[161,162] ;[162,163] }[164,165] function[167,175] name[176,182] ([182,183] name[183,187] )[187,188] {[189,190] if[192,194] ([195,196] name[196,200] )[200,201] return[202,208] name[209,216] .[216,217] name[217,220] ([220,221] string[221,229|222,228]="nested" )[229,230] ?[231,232] void[233,237] num[238,239] :[240,241] void[242,246] num[247,248] ;[248,249] name[251,258] .[258,259] name[259,262] ([262,263] string[263,270|264,269]="after" )[270,271] ;[271,272] }[273,274] function[276,284] name[285,300] ([300,301] name[301,305] )[305,306] {[307,308] try[310,313] {[314,315] return[318,324] name[325,329] ?[330,331] void[332,336] name[337,344] .[344,345] name[345,348] ([348,349] string[349,354|350,353]="try" )[354,355] :[356,357] void[358,362] num[363,364] ;[364,365] }[367,368] finally[369,376] {[377,378] name[381,388] .[388,389] name[389,392] ([392,393] string[393,402|394,401]="finally" )[402,403] ;[403,404] }[406,407] name[409,416] .[416,417] name[417,420] ([420,421] string[421,434|422,433]="unreachable" )[434,435] ;[435,436] }[437,438] function[440,448] name[449,454] ([454,455] name[455,459] )[459,460] {[461,462] return[464,470] name[471,475] ?[476,477] void[478,482] num[483,484] :[485,486] num[487,488] ;[488,489] }[490,491] name[493,498] function[499,507] *[507,508] name[509,516] ([516,517] name[517,521] )[521,522] {[523,524] return[526,532] name[533,537] ?[538,539] void[540,544] name[545,552] .[552,553] name[553,556] ([556,557] string[557,566|558,565]="awaited" )[566,567] :[568,569] void[570,574] num[575,576] ;[576,577] }[578,579] name[581,588] .[588,589] name[589,592] ([592,593] name[593,599] ([599,600] )[600,601] ,[601,602] name[603,610] ([610,611] true[611,615] )[615,616] ,[616,617] name[618,625] ([625,626] false[626,631] )[631,632] )[632,633] ;[633,634] name[635,642] .[642,643] name[643,646] ([646,647] name[647,653] ([653,654] true[654,658] )[658,659] ,[659,660] name[661,667] ([667,668] false[668,673] )[673,674] )[674,675] ;[675,676] name[677,684] .[684,685] name[685,688] ([688,689] name[689,704] ([704,705] true[705,709] )[709,710] ,[710,711] name[712,727] ([727,728] false[728,733] )[733,734] )[734,735] ;[735,736] name[737,744] .[744,745] name[745,748] ([748,749] name[749,754] ([754,755] true[755,759] )[759,760] ,[760,761] name[762,767] ([767,768] false[768,773] )[773,774] )[774,775] ;[775,776] end=777
```

## parses: tree

```
Program[0,777] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,15] name="shared"
    body: BlockStatement[18,68]
      body: ReturnStatement[21,66]
        argument: ConditionalExpression[28,65]
          test: CallExpression[28,47]
            callee: MemberExpression[28,39]
              object: Identifier[28,35] name="console"
              property: Identifier[36,39] name="log"
            arguments: Literal[40,46] value="test" raw="\"test\""
          consequent: UnaryExpression[50,56] prefix operator="void"
            argument: Literal[55,56] value=5 raw="5"
          alternate: UnaryExpression[59,65] prefix operator="void"
            argument: Literal[64,65] value=5 raw="5"
  body[1]: FunctionDeclaration[70,165]
    id: Identifier[79,86] name="effects"
    params: Identifier[87,91] name="flag"
    body: BlockStatement[93,165]
      body: ReturnStatement[96,163]
        argument: ConditionalExpression[103,162]
          test: Identifier[103,107] name="flag"
          consequent: UnaryExpression[110,134] prefix operator="void"
            argument: CallExpression[115,134]
              callee: MemberExpression[115,126]
                object: Identifier[115,122] name="console"
                property: Identifier[123,126] name="log"
              arguments: Literal[127,133] value="left" raw="\"left\""
          alternate: UnaryExpression[137,162] prefix operator="void"
            argument: CallExpression[142,162]
              callee: MemberExpression[142,153]
                object: Identifier[142,149] name="console"
                property: Identifier[150,153] name="log"
              arguments: Literal[154,161] value="right" raw="\"right\""
  body[2]: FunctionDeclaration[167,274]
    id: Identifier[176,182] name="nested"
    params: Identifier[183,187] name="flag"
    body: BlockStatement[189,274]
      body[0]: IfStatement[192,249]
        test: Identifier[196,200] name="flag"
        consequent: ReturnStatement[202,249]
          argument: ConditionalExpression[209,248]
            test: CallExpression[209,230]
              callee: MemberExpression[209,220]
                object: Identifier[209,216] name="console"
                property: Identifier[217,220] name="log"
              arguments: Literal[221,229] value="nested" raw="\"nested\""
            consequent: UnaryExpression[233,239] prefix operator="void"
              argument: Literal[238,239] value=5 raw="5"
            alternate: UnaryExpression[242,248] prefix operator="void"
              argument: Literal[247,248] value=5 raw="5"
      body[1]: ExpressionStatement[251,272]
        expression: CallExpression[251,271]
          callee: MemberExpression[251,262]
            object: Identifier[251,258] name="console"
            property: Identifier[259,262] name="log"
          arguments: Literal[263,270] value="after" raw="\"after\""
  body[3]: FunctionDeclaration[276,438]
    id: Identifier[285,300] name="protectedReturn"
    params: Identifier[301,305] name="flag"
    body: BlockStatement[307,438]
      body[0]: TryStatement[310,407]
        block: BlockStatement[314,368]
          body: ReturnStatement[318,365]
            argument: ConditionalExpression[325,364]
              test: Identifier[325,329] name="flag"
              consequent: UnaryExpression[332,355] prefix operator="void"
                argument: CallExpression[337,355]
                  callee: MemberExpression[337,348]
                    object: Identifier[337,344] name="console"
                    property: Identifier[345,348] name="log"
                  arguments: Literal[349,354] value="try" raw="\"try\""
              alternate: UnaryExpression[358,364] prefix operator="void"
                argument: Literal[363,364] value=5 raw="5"
        finalizer: BlockStatement[377,407]
          body: ExpressionStatement[381,404]
            expression: CallExpression[381,403]
              callee: MemberExpression[381,392]
                object: Identifier[381,388] name="console"
                property: Identifier[389,392] name="log"
              arguments: Literal[393,402] value="finally" raw="\"finally\""
      body[1]: ExpressionStatement[409,436]
        expression: CallExpression[409,435]
          callee: MemberExpression[409,420]
            object: Identifier[409,416] name="console"
            property: Identifier[417,420] name="log"
          arguments: Literal[421,434] value="unreachable" raw="\"unreachable\""
  body[4]: FunctionDeclaration[440,491]
    id: Identifier[449,454] name="mixed"
    params: Identifier[455,459] name="flag"
    body: BlockStatement[461,491]
      body: ReturnStatement[464,489]
        argument: ConditionalExpression[471,488]
          test: Identifier[471,475] name="flag"
          consequent: UnaryExpression[478,484] prefix operator="void"
            argument: Literal[483,484] value=5 raw="5"
          alternate: Literal[487,488] value=5 raw="5"
  body[5]: FunctionDeclaration[493,579] generator async
    id: Identifier[509,516] name="awaited"
    params: Identifier[517,521] name="flag"
    body: BlockStatement[523,579]
      body: ReturnStatement[526,577]
        argument: ConditionalExpression[533,576]
          test: Identifier[533,537] name="flag"
          consequent: UnaryExpression[540,567] prefix operator="void"
            argument: CallExpression[545,567]
              callee: MemberExpression[545,556]
                object: Identifier[545,552] name="console"
                property: Identifier[553,556] name="log"
              arguments: Literal[557,566] value="awaited" raw="\"awaited\""
          alternate: UnaryExpression[570,576] prefix operator="void"
            argument: Literal[575,576] value=5 raw="5"
  body[6]: ExpressionStatement[581,634]
    expression: CallExpression[581,633]
      callee: MemberExpression[581,592]
        object: Identifier[581,588] name="console"
        property: Identifier[589,592] name="log"
      arguments[0]: CallExpression[593,601]
        callee: Identifier[593,599] name="shared"
      arguments[1]: CallExpression[603,616]
        callee: Identifier[603,610] name="effects"
        arguments: Literal[611,615] value=true raw="true"
      arguments[2]: CallExpression[618,632]
        callee: Identifier[618,625] name="effects"
        arguments: Literal[626,631] value=false raw="false"
  body[7]: ExpressionStatement[635,676]
    expression: CallExpression[635,675]
      callee: MemberExpression[635,646]
        object: Identifier[635,642] name="console"
        property: Identifier[643,646] name="log"
      arguments[0]: CallExpression[647,659]
        callee: Identifier[647,653] name="nested"
        arguments: Literal[654,658] value=true raw="true"
      arguments[1]: CallExpression[661,674]
        callee: Identifier[661,667] name="nested"
        arguments: Literal[668,673] value=false raw="false"
  body[8]: ExpressionStatement[677,736]
    expression: CallExpression[677,735]
      callee: MemberExpression[677,688]
        object: Identifier[677,684] name="console"
        property: Identifier[685,688] name="log"
      arguments[0]: CallExpression[689,710]
        callee: Identifier[689,704] name="protectedReturn"
        arguments: Literal[705,709] value=true raw="true"
      arguments[1]: CallExpression[712,734]
        callee: Identifier[712,727] name="protectedReturn"
        arguments: Literal[728,733] value=false raw="false"
  body[9]: ExpressionStatement[737,776]
    expression: CallExpression[737,775]
      callee: MemberExpression[737,748]
        object: Identifier[737,744] name="console"
        property: Identifier[745,748] name="log"
      arguments[0]: CallExpression[749,760]
        callee: Identifier[749,754] name="mixed"
        arguments: Literal[755,759] value=true raw="true"
      arguments[1]: CallExpression[762,774]
        callee: Identifier[762,767] name="mixed"
        arguments: Literal[768,773] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function shared() {
  return console.log("test") ? void 5 : void 5;
}

function effects(flag) {
  return flag ? void console.log("left") : void console.log("right");
}

function nested(flag) {
  if (flag) return console.log("nested") ? void 5 : void 5;
  console.log("after");
}

function protectedReturn(flag) {
  try {
    return flag ? void console.log("try") : void 5;
  } finally {
    console.log("finally");
  }
  console.log("unreachable");
}

function mixed(flag) {
  return flag ? void 5 : 5;
}

async function* awaited(flag) {
  return flag ? void console.log("awaited") : void 5;
}

console.log(shared(), effects(true), effects(false));
console.log(nested(true), nested(false));
console.log(protectedReturn(true), protectedReturn(false));
console.log(mixed(true), mixed(false));
```

## prints {"mode":"minify"}: code

```
function shared(){return console.log("test")?void 5:void 5}function effects(flag){return flag?void console.log("left"):void console.log("right")}function nested(flag){if(flag)return console.log("nested")?void 5:void 5;console.log("after")}function protectedReturn(flag){try{return flag?void console.log("try"):void 5}finally{console.log("finally")}console.log("unreachable")}function mixed(flag){return flag?void 5:5}async function*awaited(flag){return flag?void console.log("awaited"):void 5}console.log(shared(),effects(true),effects(false));console.log(nested(true),nested(false));console.log(protectedReturn(true),protectedReturn(false));console.log(mixed(true),mixed(false));
```

## prints {"compress":{"defaults":false,"conditionals":true,"side_effects":true,"if_return":true},"mangle":false,"mode":"minify"}: code

```
function shared(){console.log("test")}function effects(flag){flag?console.log("left"):console.log("right")}function nested(flag){if(flag)return console.log("nested"),void 5;console.log("after")}function protectedReturn(flag){try{return flag?void console.log("try"):void 5}finally{console.log("finally")}}function mixed(flag){return flag?void 5:5}async function*awaited(flag){return flag?void console.log("awaited"):void 5}console.log(shared(),effects(!0),effects(!1));console.log(nested(!0),nested(!1));console.log(protectedReturn(!0),protectedReturn(!1));console.log(mixed(!0),mixed(!1));
```

## prints {"mode":"copy"}: code

```
function shared() {
	return console.log("test") ? void 5 : void 5;
}

function effects(flag) {
	return flag ? void console.log("left") : void console.log("right");
}

function nested(flag) {
	if (flag) return console.log("nested") ? void 5 : void 5;
	console.log("after");
}

function protectedReturn(flag) {
	try {
		return flag ? void console.log("try") : void 5;
	} finally {
		console.log("finally");
	}
	console.log("unreachable");
}

function mixed(flag) {
	return flag ? void 5 : 5;
}

async function* awaited(flag) {
	return flag ? void console.log("awaited") : void 5;
}

console.log(shared(), effects(true), effects(false));
console.log(nested(true), nested(false));
console.log(protectedReturn(true), protectedReturn(false));
console.log(mixed(true), mixed(false));

```
