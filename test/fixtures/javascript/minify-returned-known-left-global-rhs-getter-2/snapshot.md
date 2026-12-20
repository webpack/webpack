## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ,[14,15] name[16,19] =[20,21] {[22,23] }[23,24] ;[24,25] function[26,34] name[35,41] ([41,42] name[42,47] )[47,48] {[49,50] return[51,57] typeof[58,64] name[65,70] +/-[71,72] string[73,76|74,75]=":" +/-[77,78] name[79,85] ([85,86] name[86,91] )[91,92] ;[92,93] }[94,95] var[96,99] name[100,105] =[106,107] void[108,112] num[113,114] ;[114,115] function[116,124] name[125,126] ([126,127] )[127,128] {[128,129] var[129,132] name[133,134] =[134,135] num[135,136] ;[136,137] return[137,143] name[144,145] _=[145,147] name[147,152] }[152,153] name[153,156] .[156,157] name[157,158] =[158,159] name[159,160] ;[160,161] var[162,165] name[166,172] ,[172,173] name[174,179] ;[179,180] try[181,184] {[185,186] name[187,193] =[194,195] name[196,199] [[199,200] string[200,203|201,202]="f" ][203,204] ([204,205] name[205,210] )[210,211] ;[211,212] }[213,214] catch[215,220] ([221,222] name[222,228] )[228,229] {[230,231] name[232,237] =[238,239] name[240,246] .[246,247] name[247,251] +/-[252,253] string[254,257|255,256]=":" +/-[258,259] name[260,266] .[266,267] name[267,274] ;[274,275] }[276,277] var[278,281] name[282,293] =[294,295] {[296,297] name[298,303] :[303,304] name[305,310] ,[310,311] name[312,318] :[318,319] name[320,326] ([326,327] name[327,333] )[333,334] }[335,336] ;[336,337] if[338,340] ([341,342] name[342,347] ==/!=/===/!==[348,351] name[352,361] )[361,362] name[363,374] .[374,375] name[375,380] =[381,382] name[383,388] ;[388,389] if[390,392] ([393,394] name[394,397] .[397,398] name[398,405] )[405,406] name[407,418] .[418,419] name[419,427] =[428,429] name[430,436] ([436,437] name[437,440] .[440,441] name[441,448] ([448,449] )[449,450] )[450,451] ;[451,452] if[453,455] ([456,457] string[457,463|458,462]="seen" in[464,466] name[467,470] )[470,471] name[472,483] .[483,484] name[484,488] =[489,490] name[491,497] ([497,498] name[498,501] .[501,502] name[502,506] )[506,507] ;[507,508] if[509,511] ([512,513] name[513,516] .[516,517] name[517,522] ==/!=/===/!==[523,526] name[527,536] )[536,537] name[538,549] .[549,550] name[550,558] =[559,560] name[561,564] .[564,565] name[565,570] ;[570,571] name[572,579] .[579,580] name[580,583] ([583,584] name[584,588] .[588,589] name[589,598] ([598,599] name[599,610] )[610,611] )[611,612] ;[612,613] end=614
```

## parses: tree

```
Program[0,614] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="var"
    declarations[0]: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
    declarations[1]: VariableDeclarator[16,24]
      id: Identifier[16,19] name="out"
      init: ObjectExpression[22,24]
  body[1]: FunctionDeclaration[26,95]
    id: Identifier[35,41] name="serial"
    params: Identifier[42,47] name="value"
    body: BlockStatement[49,95]
      body: ReturnStatement[51,93]
        argument: BinaryExpression[58,92] operator="+"
          left: BinaryExpression[58,76] operator="+"
            left: UnaryExpression[58,70] prefix operator="typeof"
              argument: Identifier[65,70] name="value"
            right: Literal[73,76] value=":" raw="\":\""
          right: CallExpression[79,92]
            callee: Identifier[79,85] name="String"
            arguments: Identifier[86,91] name="value"
  body[2]: VariableDeclaration[96,115] kind="var"
    declarations: VariableDeclarator[100,114]
      id: Identifier[100,105] name="value"
      init: UnaryExpression[108,114] prefix operator="void"
        argument: Literal[113,114] value=0 raw="0"
  body[3]: FunctionDeclaration[116,153]
    id: Identifier[125,126] name="f"
    body: BlockStatement[128,153]
      body[0]: VariableDeclaration[129,137] kind="var"
        declarations: VariableDeclarator[133,136]
          id: Identifier[133,134] name="a"
          init: Literal[135,136] value=5 raw="5"
      body[1]: ReturnStatement[137,152]
        argument: AssignmentExpression[144,152] operator="+="
          left: Identifier[144,145] name="a"
          right: Identifier[147,152] name="right"
  body[4]: ExpressionStatement[153,161]
    expression: AssignmentExpression[153,160] operator="="
      left: MemberExpression[153,158]
        object: Identifier[153,156] name="out"
        property: Identifier[157,158] name="f"
      right: Identifier[159,160] name="f"
  body[5]: VariableDeclaration[162,180] kind="var"
    declarations[0]: VariableDeclarator[166,172]
      id: Identifier[166,172] name="result"
    declarations[1]: VariableDeclarator[174,179]
      id: Identifier[174,179] name="error"
  body[6]: TryStatement[181,277]
    block: BlockStatement[185,214]
      body: ExpressionStatement[187,212]
        expression: AssignmentExpression[187,211] operator="="
          left: Identifier[187,193] name="result"
          right: CallExpression[196,211]
            callee: MemberExpression[196,204] computed
              object: Identifier[196,199] name="out"
              property: Literal[200,203] value="f" raw="\"f\""
            arguments: Identifier[205,210] name="value"
    handler: CatchClause[215,277]
      param: Identifier[222,228] name="caught"
      body: BlockStatement[230,277]
        body: ExpressionStatement[232,275]
          expression: AssignmentExpression[232,274] operator="="
            left: Identifier[232,237] name="error"
            right: BinaryExpression[240,274] operator="+"
              left: BinaryExpression[240,257] operator="+"
                left: MemberExpression[240,251]
                  object: Identifier[240,246] name="caught"
                  property: Identifier[247,251] name="name"
                right: Literal[254,257] value=":" raw="\":\""
              right: MemberExpression[260,274]
                object: Identifier[260,266] name="caught"
                property: Identifier[267,274] name="message"
  body[7]: VariableDeclaration[278,337] kind="var"
    declarations: VariableDeclarator[282,336]
      id: Identifier[282,293] name="observation"
      init: ObjectExpression[296,336]
        properties[0]: Property[298,310] kind="init"
          key: Identifier[298,303] name="trace"
          value: Identifier[305,310] name="trace"
        properties[1]: Property[312,334] kind="init"
          key: Identifier[312,318] name="result"
          value: CallExpression[320,334]
            callee: Identifier[320,326] name="serial"
            arguments: Identifier[327,333] name="result"
  body[8]: IfStatement[338,389]
    test: BinaryExpression[342,361] operator="!=="
      left: Identifier[342,347] name="error"
      right: Identifier[352,361] name="undefined"
    consequent: ExpressionStatement[363,389]
      expression: AssignmentExpression[363,388] operator="="
        left: MemberExpression[363,380]
          object: Identifier[363,374] name="observation"
          property: Identifier[375,380] name="error"
        right: Identifier[383,388] name="error"
  body[9]: IfStatement[390,452]
    test: MemberExpression[394,405]
      object: Identifier[394,397] name="out"
      property: Identifier[398,405] name="capture"
    consequent: ExpressionStatement[407,452]
      expression: AssignmentExpression[407,451] operator="="
        left: MemberExpression[407,427]
          object: Identifier[407,418] name="observation"
          property: Identifier[419,427] name="captured"
        right: CallExpression[430,451]
          callee: Identifier[430,436] name="serial"
          arguments: CallExpression[437,450]
            callee: MemberExpression[437,448]
              object: Identifier[437,440] name="out"
              property: Identifier[441,448] name="capture"
  body[10]: IfStatement[453,508]
    test: BinaryExpression[457,470] operator="in"
      left: Literal[457,463] value="seen" raw="\"seen\""
      right: Identifier[467,470] name="out"
    consequent: ExpressionStatement[472,508]
      expression: AssignmentExpression[472,507] operator="="
        left: MemberExpression[472,488]
          object: Identifier[472,483] name="observation"
          property: Identifier[484,488] name="seen"
        right: CallExpression[491,507]
          callee: Identifier[491,497] name="serial"
          arguments: MemberExpression[498,506]
            object: Identifier[498,501] name="out"
            property: Identifier[502,506] name="seen"
  body[11]: IfStatement[509,571]
    test: BinaryExpression[513,536] operator="!=="
      left: MemberExpression[513,522]
        object: Identifier[513,516] name="out"
        property: Identifier[517,522] name="error"
      right: Identifier[527,536] name="undefined"
    consequent: ExpressionStatement[538,571]
      expression: AssignmentExpression[538,570] operator="="
        left: MemberExpression[538,558]
          object: Identifier[538,549] name="observation"
          property: Identifier[550,558] name="tdzError"
        right: MemberExpression[561,570]
          object: Identifier[561,564] name="out"
          property: Identifier[565,570] name="error"
  body[12]: ExpressionStatement[572,613]
    expression: CallExpression[572,612]
      callee: MemberExpression[572,583]
        object: Identifier[572,579] name="console"
        property: Identifier[580,583] name="log"
      arguments: CallExpression[584,611]
        callee: MemberExpression[584,598]
          object: Identifier[584,588] name="JSON"
          property: Identifier[589,598] name="stringify"
        arguments: Identifier[599,610] name="observation"
```

## prints {"mode":"beautify"}: code

```
var trace = [], out = {};
function serial(value) {
  return typeof value + ":" + String(value);
}
var value = void 0;
function f() {
  var a = 5;
  return a += right;
}
out.f = f;
var result, error;
try {
  result = out["f"](value);
} catch (caught) {
  error = caught.name + ":" + caught.message;
}
var observation = { trace: trace, result: serial(result) };
if (error !== undefined) observation.error = error;
if (out.capture) observation.captured = serial(out.capture());
if ("seen" in out) observation.seen = serial(out.seen);
if (out.error !== undefined) observation.tdzError = out.error;
console.log(JSON.stringify(observation));
```

## prints {"mode":"minify"}: code

```
var trace=[],out={};function serial(value){return typeof value+":"+String(value)}var value=void 0;function f(){var a=5;return a+=right}out.f=f;var result,error;try{result=out["f"](value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==undefined)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==undefined)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false,"collapse_vars":true,"dead_code":true,"unused":true},"mangle":false}: code

```
var trace=[],out={},result,error;function serial(value){return typeof value+":"+String(value)}var value;function f(){return 5+right}out.f=f;try{result=out.f(value)}catch(caught){error=caught.name+":"+caught.message}var observation={trace:trace,result:serial(result)};if(error!==void 0)observation.error=error;if(out.capture)observation.captured=serial(out.capture());if("seen"in out)observation.seen=serial(out.seen);if(out.error!==void 0)observation.tdzError=out.error;console.log(JSON.stringify(observation));
```

## prints {"mode":"copy"}: code

```
var trace = [], out = {};
function serial(value) { return typeof value + ":" + String(value); }
var value = void 0;
function f(){var a=5;return a+=right}out.f=f;
var result, error;
try { result = out["f"](value); }
catch (caught) { error = caught.name + ":" + caught.message; }
var observation = { trace: trace, result: serial(result) };
if (error !== undefined) observation.error = error;
if (out.capture) observation.captured = serial(out.capture());
if ("seen" in out) observation.seen = serial(out.seen);
if (out.error !== undefined) observation.tdzError = out.error;
console.log(JSON.stringify(observation));

```
