## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] )[30,31] {[32,33] name[35,40] ++/--[40,42] ;[42,43] return[45,51] name[52,57] ;[57,58] }[59,60] function[61,69] name[70,73] ([73,74] )[74,75] {[76,77] var[79,82] name[83,88] ;[88,89] return[91,97] name[98,103] ,[103,104] name[105,110] ([110,111] )[111,112] ;[112,113] }[114,115] function[116,124] name[125,129] ([129,130] )[130,131] {[132,133] throw[135,140] ([141,142] num[142,143] ,[143,144] new[145,148] name[149,154] ([154,155] string[155,164|156,163]="thrown " +/-[165,166] name[167,172] ([172,173] )[173,174] )[174,175] )[175,176] ;[176,177] }[178,179] name[180,187] .[187,188] name[188,191] ([191,192] name[192,195] ([195,196] )[196,197] ,[197,198] name[199,202] ([202,203] )[203,204] )[204,205] ;[205,206] try[207,210] {[211,212] name[214,218] ([218,219] )[219,220] ;[220,221] }[222,223] catch[224,229] ([230,231] name[231,236] )[236,237] {[238,239] name[241,248] .[248,249] name[249,252] ([252,253] name[253,258] .[258,259] name[259,266] ,[266,267] name[268,272] ==/!=/===/!==[273,276] name[277,281] )[281,282] ;[282,283] }[284,285] function[286,294] name[295,299] ([299,300] name[300,304] ,[304,305] name[306,311] )[311,312] {[313,314] if[316,318] ([319,320] name[320,324] )[324,325] return[326,332] name[333,338] ,[338,339] num[340,341] ;[341,342] return[344,350] name[351,356] +/-[357,358] num[359,360] ;[360,361] }[362,363] function[364,372] name[373,377] ([377,378] name[378,382] ,[382,383] name[384,389] )[389,390] {[391,392] if[394,396] ([397,398] name[398,402] )[402,403] return[404,410] name[411,416] ,[416,417] name[418,423] ([423,424] )[424,425] ;[425,426] return[428,434] name[435,440] +/-[441,442] num[443,444] ;[444,445] }[446,447] name[448,455] .[455,456] name[456,459] ([459,460] name[460,464] ([464,465] num[465,466] ,[466,467] num[468,469] )[469,470] ,[470,471] name[472,476] ([476,477] num[477,478] ,[478,479] num[480,481] )[481,482] ,[482,483] name[484,488] ([488,489] num[489,490] ,[490,491] num[492,493] )[493,494] ,[494,495] name[496,500] ([500,501] num[501,502] ,[502,503] num[504,505] )[505,506] )[506,507] ;[507,508] end=509
```

## parses: tree

```
Program[0,509] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,60]
    id: Identifier[24,29] name="count"
    body: BlockStatement[32,60]
      body[0]: ExpressionStatement[35,43]
        expression: UpdateExpression[35,42] operator="++"
          argument: Identifier[35,40] name="calls"
      body[1]: ReturnStatement[45,58]
        argument: Identifier[52,57] name="calls"
  body[2]: FunctionDeclaration[61,115]
    id: Identifier[70,73] name="run"
    body: BlockStatement[76,115]
      body[0]: VariableDeclaration[79,89] kind="var"
        declarations: VariableDeclarator[83,88]
          id: Identifier[83,88] name="unset"
      body[1]: ReturnStatement[91,113]
        argument: SequenceExpression[98,112]
          expressions[0]: Identifier[98,103] name="unset"
          expressions[1]: CallExpression[105,112]
            callee: Identifier[105,110] name="count"
  body[3]: FunctionDeclaration[116,179]
    id: Identifier[125,129] name="fail"
    body: BlockStatement[132,179]
      body: ThrowStatement[135,177]
        argument: SequenceExpression[142,175]
          expressions[0]: Literal[142,143] value=1 raw="1"
          expressions[1]: NewExpression[145,175]
            callee: Identifier[149,154] name="Error"
            arguments: BinaryExpression[155,174] operator="+"
              left: Literal[155,164] value="thrown " raw="\"thrown \""
              right: CallExpression[167,174]
                callee: Identifier[167,172] name="count"
  body[4]: ExpressionStatement[180,206]
    expression: CallExpression[180,205]
      callee: MemberExpression[180,191]
        object: Identifier[180,187] name="console"
        property: Identifier[188,191] name="log"
      arguments[0]: CallExpression[192,197]
        callee: Identifier[192,195] name="run"
      arguments[1]: CallExpression[199,204]
        callee: Identifier[199,202] name="run"
  body[5]: TryStatement[207,285]
    block: BlockStatement[211,223]
      body: ExpressionStatement[214,221]
        expression: CallExpression[214,220]
          callee: Identifier[214,218] name="fail"
    handler: CatchClause[224,285]
      param: Identifier[231,236] name="error"
      body: BlockStatement[238,285]
        body: ExpressionStatement[241,283]
          expression: CallExpression[241,282]
            callee: MemberExpression[241,252]
              object: Identifier[241,248] name="console"
              property: Identifier[249,252] name="log"
            arguments[0]: MemberExpression[253,266]
              object: Identifier[253,258] name="error"
              property: Identifier[259,266] name="message"
            arguments[1]: BinaryExpression[268,281] operator="==="
              left: Identifier[268,272] name="fail"
              right: Identifier[277,281] name="fail"
  body[6]: FunctionDeclaration[286,363]
    id: Identifier[295,299] name="pick"
    params[0]: Identifier[300,304] name="flag"
    params[1]: Identifier[306,311] name="other"
    body: BlockStatement[313,363]
      body[0]: IfStatement[316,342]
        test: Identifier[320,324] name="flag"
        consequent: ReturnStatement[326,342]
          argument: SequenceExpression[333,341]
            expressions[0]: Identifier[333,338] name="other"
            expressions[1]: Literal[340,341] value=1 raw="1"
      body[1]: ReturnStatement[344,361]
        argument: BinaryExpression[351,360] operator="+"
          left: Identifier[351,356] name="other"
          right: Literal[359,360] value=2 raw="2"
  body[7]: FunctionDeclaration[364,447]
    id: Identifier[373,377] name="call"
    params[0]: Identifier[378,382] name="flag"
    params[1]: Identifier[384,389] name="other"
    body: BlockStatement[391,447]
      body[0]: IfStatement[394,426]
        test: Identifier[398,402] name="flag"
        consequent: ReturnStatement[404,426]
          argument: SequenceExpression[411,425]
            expressions[0]: Identifier[411,416] name="other"
            expressions[1]: CallExpression[418,425]
              callee: Identifier[418,423] name="count"
      body[1]: ReturnStatement[428,445]
        argument: BinaryExpression[435,444] operator="+"
          left: Identifier[435,440] name="other"
          right: Literal[443,444] value=2 raw="2"
  body[8]: ExpressionStatement[448,508]
    expression: CallExpression[448,507]
      callee: MemberExpression[448,459]
        object: Identifier[448,455] name="console"
        property: Identifier[456,459] name="log"
      arguments[0]: CallExpression[460,470]
        callee: Identifier[460,464] name="pick"
        arguments[0]: Literal[465,466] value=1 raw="1"
        arguments[1]: Literal[468,469] value=0 raw="0"
      arguments[1]: CallExpression[472,482]
        callee: Identifier[472,476] name="pick"
        arguments[0]: Literal[477,478] value=0 raw="0"
        arguments[1]: Literal[480,481] value=0 raw="0"
      arguments[2]: CallExpression[484,494]
        callee: Identifier[484,488] name="call"
        arguments[0]: Literal[489,490] value=1 raw="1"
        arguments[1]: Literal[492,493] value=0 raw="0"
      arguments[3]: CallExpression[496,506]
        callee: Identifier[496,500] name="call"
        arguments[0]: Literal[501,502] value=0 raw="0"
        arguments[1]: Literal[504,505] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function count() {
  calls++;
  return calls;
}
function run() {
  var unset;
  return unset, count();
}
function fail() {
  throw 1, new Error("thrown " + count());
}
console.log(run(), run());
try {
  fail();
} catch (error) {
  console.log(error.message, fail === fail);
}
function pick(flag, other) {
  if (flag) return other, 1;
  return other + 2;
}
function call(flag, other) {
  if (flag) return other, count();
  return other + 2;
}
console.log(pick(1, 0), pick(0, 0), call(1, 0), call(0, 0));
```

## prints {"mode":"minify"}: code

```
var calls=0;function count(){calls++;return calls}function run(){var unset;return unset,count()}function fail(){throw 1,new Error("thrown "+count())}console.log(run(),run());try{fail()}catch(error){console.log(error.message,fail===fail)}function pick(flag,other){if(flag)return other,1;return other+2}function call(flag,other){if(flag)return other,count();return other+2}console.log(pick(1,0),pick(0,0),call(1,0),call(0,0));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var calls=0;function count(){return calls++,calls}function run(){return count()}function fail(){throw Error("thrown "+count())}console.log(run(),run());try{fail()}catch(error){console.log(error.message,!0)}function pick(flag,other){return flag?1:other+2}function call(flag,other){return flag?count():other+2}console.log(pick(1,0),pick(0,0),call(1,0),call(0,0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=0;function count(){return calls++,calls}function run(){return count()}function fail(){throw Error("thrown "+count())}console.log(run(),run());try{fail()}catch(error){console.log(error.message,fail===fail)}function pick(flag,other){return flag?1:other+2}function call(flag,other){return flag?count():other+2}console.log(pick(1,0),pick(0,0),call(1,0),call(0,0));
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function count() {
	calls++;
	return calls;
}
function run() {
	var unset;
	return unset, count();
}
function fail() {
	throw (1, new Error("thrown " + count()));
}
console.log(run(), run());
try {
	fail();
} catch (error) {
	console.log(error.message, fail === fail);
}
function pick(flag, other) {
	if (flag) return other, 1;
	return other + 2;
}
function call(flag, other) {
	if (flag) return other, count();
	return other + 2;
}
console.log(pick(1, 0), pick(0, 0), call(1, 0), call(0, 0));

```
