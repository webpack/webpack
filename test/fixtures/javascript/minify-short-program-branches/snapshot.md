## tokenizes: tokens

```
comment[0,71|2,71|0,2]// const[72,77] name[78,81] =[82,83] [[84,85] ][85,86] ;[86,87] const[88,93] name[94,98] =[99,100] ([101,102] name[102,107] )[107,108] =>[109,111] name[112,115] .[115,116] name[116,120] ([120,121] `[121,122] template[122,127] ${[127,129] name[129,134] }[134,135] template[135,135] `[135,136] )[136,137] ;[137,138] const[139,144] name[145,149] =[150,151] ([152,153] name[153,158] )[158,159] =>[160,162] name[163,166] .[166,167] name[167,171] ([171,172] `[172,173] template[173,178] ${[178,180] name[180,185] }[185,186] template[186,186] `[186,187] )[187,188] ;[188,189] const[190,195] name[196,201] =[202,203] ([204,205] name[205,210] ,[210,211] name[212,217] )[217,218] =>[219,221] {[222,223] name[225,228] name[229,233] =[234,235] name[236,241] ;[241,242] name[244,249] ==/!=/===/!==[250,253] ([254,255] name[255,259] =[260,261] name[262,267] )[267,268] ?[269,270] name[271,275] ([275,276] name[276,281] )[281,282] :[283,284] name[285,289] ([289,290] name[290,295] )[295,296] ;[296,297] name[299,304] ==/!=/===/!==[305,308] name[309,313] ?[314,315] name[316,320] ([320,321] name[321,326] )[326,327] :[328,329] name[330,334] ([334,335] name[335,340] )[340,341] ;[341,342] const[344,349] name[350,354] =[355,356] name[357,362] ==/!=/===/!==[363,366] name[367,372] ?[373,374] ([375,376] name[376,377] ,[377,378] name[379,380] )[380,381] =>[382,384] name[385,386] +/-[387,388] name[389,390] :[391,392] ([393,394] name[394,395] ,[395,396] name[397,398] )[398,399] =>[400,402] name[403,404] +/-[405,406] name[407,408] ;[408,409] const[411,416] name[417,422] =[423,424] {[425,426] name[427,430] :[430,431] name[432,437] ==/!=/===/!==[438,441] num[442,443] ?[444,445] {[446,447] name[448,449] :[449,450] string[451,454|452,453]=":" }[455,456] :[457,458] [[459,460] string[460,463|461,462]="?" ,[463,464] name[465,470] ][470,471] }[472,473] ;[473,474] name[476,479] .[479,480] name[480,484] ([484,485] name[485,489] ([489,490] num[490,491] ,[491,492] num[493,494] )[494,495] ,[495,496] name[497,501] .[501,502] name[502,511] ([511,512] name[512,517] )[517,518] )[518,519] ;[519,520] return[522,528] name[529,534] ==/!=/===/!==[535,538] num[539,540] ?[541,542] regexp[543,549|544,548]=/[:)]/ .[549,550] name[550,554] ([554,555] string[555,558|556,557]=":" )[558,559] :[560,561] `[562,563] template[563,563] ${[563,565] name[565,570] ==/!=/===/!==[571,574] num[575,576] ?[577,578] string[579,584|580,583]="two" :[585,586] name[587,592] }[592,593] template[593,593] `[593,594] ;[594,595] }[596,597] ;[597,598] name[599,602] .[602,603] name[603,607] ([607,608] name[608,613] ([613,614] num[614,615] ,[615,616] num[617,618] )[618,619] ,[619,620] name[621,626] ([626,627] num[627,628] ,[628,629] num[630,631] )[631,632] ,[632,633] name[634,639] ([639,640] num[640,641] ,[641,642] num[643,644] )[644,645] ,[645,646] name[647,652] ([652,653] num[653,654] ,[654,655] name[656,659] )[659,660] )[660,661] ;[661,662] name[663,669] .[669,670] name[670,677] =[678,679] name[680,683] ;[683,684] end=685
```

## parses: tree

```
Program[0,685] sourceType="module"
  body[0]: VariableDeclaration[72,87] kind="const"
    declarations: VariableDeclarator[78,86]
      id: Identifier[78,81] name="log"
      init: ArrayExpression[84,86]
  body[1]: VariableDeclaration[88,138] kind="const"
    declarations: VariableDeclarator[94,137]
      id: Identifier[94,98] name="pass"
      init: ArrowFunctionExpression[101,137] expression
        params: Identifier[102,107] name="value"
        body: CallExpression[112,137]
          callee: MemberExpression[112,120]
            object: Identifier[112,115] name="log"
            property: Identifier[116,120] name="push"
          arguments: TemplateLiteral[121,136]
            quasis[0]: TemplateElement[122,127] value={"raw":"pass ","cooked":"pass "}
            quasis[1]: TemplateElement[135,135] value={"raw":"","cooked":""} tail
            expressions: Identifier[129,134] name="value"
  body[2]: VariableDeclaration[139,189] kind="const"
    declarations: VariableDeclarator[145,188]
      id: Identifier[145,149] name="fail"
      init: ArrowFunctionExpression[152,188] expression
        params: Identifier[153,158] name="value"
        body: CallExpression[163,188]
          callee: MemberExpression[163,171]
            object: Identifier[163,166] name="log"
            property: Identifier[167,171] name="push"
          arguments: TemplateLiteral[172,187]
            quasis[0]: TemplateElement[173,178] value={"raw":"fail ","cooked":"fail "}
            quasis[1]: TemplateElement[186,186] value={"raw":"","cooked":""} tail
            expressions: Identifier[180,185] name="value"
  body[3]: VariableDeclaration[190,598] kind="const"
    declarations: VariableDeclarator[196,597]
      id: Identifier[196,201] name="check"
      init: ArrowFunctionExpression[204,597]
        params[0]: Identifier[205,210] name="value"
        params[1]: Identifier[212,217] name="given"
        body: BlockStatement[222,597]
          body[0]: VariableDeclaration[225,242] kind="let"
            declarations: VariableDeclarator[229,241]
              id: Identifier[229,233] name="last"
              init: Identifier[236,241] name="given"
          body[1]: ExpressionStatement[244,297]
            expression: ConditionalExpression[244,296]
              test: BinaryExpression[244,268] operator="!=="
                left: Identifier[244,249] name="value"
                right: AssignmentExpression[255,267] operator="="
                  left: Identifier[255,259] name="last"
                  right: Identifier[262,267] name="value"
              consequent: CallExpression[271,282]
                callee: Identifier[271,275] name="fail"
                arguments: Identifier[276,281] name="value"
              alternate: CallExpression[285,296]
                callee: Identifier[285,289] name="pass"
                arguments: Identifier[290,295] name="value"
          body[2]: ExpressionStatement[299,342]
            expression: ConditionalExpression[299,341]
              test: BinaryExpression[299,313] operator="==="
                left: Identifier[299,304] name="given"
                right: Identifier[309,313] name="last"
              consequent: CallExpression[316,327]
                callee: Identifier[316,320] name="pass"
                arguments: Identifier[321,326] name="given"
              alternate: CallExpression[330,341]
                callee: Identifier[330,334] name="fail"
                arguments: Identifier[335,340] name="given"
          body[3]: VariableDeclaration[344,409] kind="const"
            declarations: VariableDeclarator[350,408]
              id: Identifier[350,354] name="pick"
              init: ConditionalExpression[357,408]
                test: BinaryExpression[357,372] operator="!=="
                  left: Identifier[357,362] name="given"
                  right: Identifier[367,372] name="value"
                consequent: ArrowFunctionExpression[375,390] expression
                  params[0]: Identifier[376,377] name="a"
                  params[1]: Identifier[379,380] name="b"
                  body: BinaryExpression[385,390] operator="+"
                    left: Identifier[385,386] name="a"
                    right: Identifier[389,390] name="b"
                alternate: ArrowFunctionExpression[393,408] expression
                  params[0]: Identifier[394,395] name="a"
                  params[1]: Identifier[397,398] name="b"
                  body: BinaryExpression[403,408] operator="-"
                    left: Identifier[403,404] name="a"
                    right: Identifier[407,408] name="b"
          body[4]: VariableDeclaration[411,474] kind="const"
            declarations: VariableDeclarator[417,473]
              id: Identifier[417,422] name="named"
              init: ObjectExpression[425,473]
                properties: Property[427,471] kind="init"
                  key: Identifier[427,430] name="key"
                  value: ConditionalExpression[432,471]
                    test: BinaryExpression[432,443] operator="==="
                      left: Identifier[432,437] name="value"
                      right: Literal[442,443] value=1 raw="1"
                    consequent: ObjectExpression[446,456]
                      properties: Property[448,454] kind="init"
                        key: Identifier[448,449] name="a"
                        value: Literal[451,454] value=":" raw="\":\""
                    alternate: ArrayExpression[459,471]
                      elements[0]: Literal[460,463] value="?" raw="\"?\""
                      elements[1]: Identifier[465,470] name="given"
          body[5]: ExpressionStatement[476,520]
            expression: CallExpression[476,519]
              callee: MemberExpression[476,484]
                object: Identifier[476,479] name="log"
                property: Identifier[480,484] name="push"
              arguments[0]: CallExpression[485,495]
                callee: Identifier[485,489] name="pick"
                arguments[0]: Literal[490,491] value=3 raw="3"
                arguments[1]: Literal[493,494] value=2 raw="2"
              arguments[1]: CallExpression[497,518]
                callee: MemberExpression[497,511]
                  object: Identifier[497,501] name="JSON"
                  property: Identifier[502,511] name="stringify"
                arguments: Identifier[512,517] name="named"
          body[6]: ReturnStatement[522,595]
            argument: ConditionalExpression[529,594]
              test: BinaryExpression[529,540] operator="==="
                left: Identifier[529,534] name="value"
                right: Literal[539,540] value=2 raw="2"
              consequent: CallExpression[543,559]
                callee: MemberExpression[543,554]
                  object: Literal[543,549] raw="/[:)]/"
                  property: Identifier[550,554] name="test"
                arguments: Literal[555,558] value=":" raw="\":\""
              alternate: TemplateLiteral[562,594]
                quasis[0]: TemplateElement[563,563] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[593,593] value={"raw":"","cooked":""} tail
                expressions: ConditionalExpression[565,592]
                  test: BinaryExpression[565,576] operator="==="
                    left: Identifier[565,570] name="given"
                    right: Literal[575,576] value=2 raw="2"
                  consequent: Literal[579,584] value="two" raw="\"two\""
                  alternate: Identifier[587,592] name="value"
  body[4]: ExpressionStatement[599,662]
    expression: CallExpression[599,661]
      callee: MemberExpression[599,607]
        object: Identifier[599,602] name="log"
        property: Identifier[603,607] name="push"
      arguments[0]: CallExpression[608,619]
        callee: Identifier[608,613] name="check"
        arguments[0]: Literal[614,615] value=1 raw="1"
        arguments[1]: Literal[617,618] value=1 raw="1"
      arguments[1]: CallExpression[621,632]
        callee: Identifier[621,626] name="check"
        arguments[0]: Literal[627,628] value=1 raw="1"
        arguments[1]: Literal[630,631] value=2 raw="2"
      arguments[2]: CallExpression[634,645]
        callee: Identifier[634,639] name="check"
        arguments[0]: Literal[640,641] value=2 raw="2"
        arguments[1]: Literal[643,644] value=2 raw="2"
      arguments[3]: CallExpression[647,660]
        callee: Identifier[647,652] name="check"
        arguments[0]: Literal[653,654] value=2 raw="2"
        arguments[1]: Identifier[656,659] name="NaN"
  body[5]: ExpressionStatement[663,684]
    expression: AssignmentExpression[663,683] operator="="
      left: MemberExpression[663,677]
        object: Identifier[663,669] name="module"
        property: Identifier[670,677] name="exports"
      right: Identifier[680,683] name="log"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const pass = (value) => log.push(`pass ${value}`);
const fail = (value) => log.push(`fail ${value}`);
const check = (value, given) => {
  let last = given;
  value !== (last = value) ? fail(value) : pass(value);
  given === last ? pass(given) : fail(given);
  const pick = given !== value ? (a, b) => a + b : (a, b) => a - b;
  const named = { key: value === 1 ? { a: ":" } : ["?", given] };
  log.push(pick(3, 2), JSON.stringify(named));
  return value === 2 ? /[:)]/.test(":") : `${given === 2 ? "two" : value}`;
};
log.push(check(1, 1), check(1, 2), check(2, 2), check(2, NaN));
module.exports = log;
```

## prints {"mode":"minify"}: code

```
const log=[];const pass=value=>log.push(`pass ${value}`);const fail=value=>log.push(`fail ${value}`);const check=(value,given)=>{let last=given;value!==(last=value)?fail(value):pass(value);given===last?pass(given):fail(given);const pick=given!==value?(a,b)=>a+b:(a,b)=>a-b;const named={key:value===1?{a:":"}:["?",given]};log.push(pick(3,2),JSON.stringify(named));return value===2?/[:)]/.test(":"):`${given===2?"two":value}`};log.push(check(1,1),check(1,2),check(2,2),check(2,NaN));module.exports=log;
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const log=[],pass=e=>log.push(`pass ${e}`),fail=e=>log.push(`fail ${e}`),check=(e,t)=>{let l=t;e===(l=e)?pass(e):fail(e),t!==l?fail(t):pass(t);let s=t===e?(e,t)=>e-t:(e,t)=>e+t;return log.push(s(3,2),JSON.stringify({key:1!==e?["?",t]:{a:":"}})),2!==e?`${2!==t?e:"two"}`:/[:)]/.test(":")};log.push(check(1,1),check(1,2),check(2,2),check(2,NaN)),module.exports=log;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],pass=value=>log.push(`pass ${value}`),fail=value=>log.push(`fail ${value}`),check=(value,given)=>{let last=given;value!==(last=value)?fail(value):pass(value);given===last?pass(given):fail(given);let pick=given!==value?(a,b)=>a+b:(a,b)=>a-b;return log.push(pick(3,2),JSON.stringify({key:1===value?{a:":"}:["?",given]})),2===value?/[:)]/.test(":"):`${2===given?"two":value}`};log.push(check(1,1),check(1,2),check(2,2),check(2,NaN));module.exports=log;
```

## prints {"mode":"minify","compress":{"comparisons":false,"conditionals":false,"sequences":false},"mangle":false}: code

```
const log=[],pass=value=>log.push(`pass ${value}`),fail=value=>log.push(`fail ${value}`),check=(value,given)=>{let last=given;value!==(last=value)?fail(value):pass(value);given===last?pass(given):fail(given);let pick=given!==value?(a,b)=>a+b:(a,b)=>a-b;log.push(pick(3,2),JSON.stringify({key:value===1?{a:":"}:["?",given]}));return value===2?/[:)]/.test(":"):`${given===2?"two":value}`};log.push(check(1,1),check(1,2),check(2,2),check(2,NaN));module.exports=log;
```

## prints {"mode":"copy"}: code

```
// Which branch of an equality comes first is what gzip codes smallest.
const log = [];
const pass = (value) => log.push(`pass ${value}`);
const fail = (value) => log.push(`fail ${value}`);
const check = (value, given) => {
	let last = given;
	value !== (last = value) ? fail(value) : pass(value);
	given === last ? pass(given) : fail(given);
	const pick = given !== value ? (a, b) => a + b : (a, b) => a - b;
	const named = { key: value === 1 ? { a: ":" } : ["?", given] };
	log.push(pick(3, 2), JSON.stringify(named));
	return value === 2 ? /[:)]/.test(":") : `${given === 2 ? "two" : value}`;
};
log.push(check(1, 1), check(1, 2), check(2, 2), check(2, NaN));
module.exports = log;

```
