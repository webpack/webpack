## tokenizes: tokens

```
comment[0,68|2,68|0,2]// function[69,77] name[78,79] ([79,80] name[80,81] ,[81,82] name[83,84] ,[84,85] name[86,87] ,[87,88] name[89,90] )[90,91] {[92,93] return[95,101] ([102,103] name[103,104] =[105,106] name[107,108] ([108,109] name[109,110] )[110,111] </>/<=/>=[112,114] num[115,116] ?[117,118] num[119,120] :[121,122] num[123,124] )[124,125] ,[125,126] name[127,128] ;[128,129] }[130,131] function[132,140] name[141,147] ([147,148] name[148,149] ,[149,150] name[151,152] )[152,153] {[154,155] return[157,163] ([164,165] name[165,166] =[167,168] name[169,170] ([170,171] )[171,172] ||[173,175] num[176,177] )[177,178] ,[178,179] name[180,181] ;[181,182] }[183,184] comment[185,219|187,219|185,187]// function[220,228] name[229,230] ([230,231] name[231,232] ,[232,233] name[234,235] ,[235,236] name[237,238] ,[238,239] name[240,241] )[241,242] {[243,244] if[246,248] ([249,250] ([250,251] ([251,252] name[252,253] =[254,255] name[256,257] ([257,258] name[258,259] )[259,260] )[260,261] ,[261,262] name[263,264] </>/<=/>=[265,267] num[268,269] )[269,270] )[270,271] name[272,273] =[274,275] num[276,277] ;[277,278] else[280,284] name[285,286] =[287,288] num[289,290] ;[290,291] return[293,299] name[300,301] ;[301,302] }[303,304] function[305,313] name[314,320] ([320,321] name[321,322] ,[322,323] name[324,325] ,[325,326] name[327,328] )[328,329] {[330,331] return[333,339] name[340,341] ([341,342] ([342,343] ([343,344] name[344,345] =[346,347] name[348,349] ([349,350] )[350,351] ?[352,353] num[354,355] :[356,357] num[358,359] )[359,360] ,[360,361] [[362,363] name[363,364] ][364,365] )[365,366] )[366,367] ;[367,368] }[369,370] function[371,379] name[380,384] ([384,385] name[385,386] )[386,387] {[388,389] return[391,397] name[398,399] ;[399,400] }[401,402] function[403,411] name[412,416] ([416,417] )[417,418] {[419,420] return[422,428] num[429,430] ;[430,431] }[432,433] [[434,435] name[435,439] ,[439,440] name[441,445] ][445,446] .[446,447] name[447,454] ([454,455] function[455,463] ([464,465] name[465,466] )[466,467] {[468,469] name[471,478] .[478,479] name[479,482] ([482,483] name[483,484] ([484,485] num[485,486] ,[486,487] name[488,489] )[489,490] ,[490,491] name[492,498] ([498,499] name[499,500] )[500,501] ,[501,502] name[503,504] ([504,505] num[505,506] ,[506,507] name[508,509] )[509,510] ,[510,511] name[512,518] ([518,519] name[519,520] ,[520,521] name[522,526] )[526,527] )[527,528] ;[528,529] }[530,531] )[531,532] ;[532,533] name[534,541] .[541,542] name[542,545] ([545,546] name[546,547] ([547,548] num[548,549] ,[549,550] name[551,555] )[555,556] ,[556,557] name[558,564] ([564,565] name[565,569] )[569,570] ,[570,571] name[572,573] ([573,574] num[574,575] ,[575,576] name[577,581] )[581,582] ,[582,583] name[584,590] ([590,591] name[591,595] ,[595,596] name[597,601] )[601,602] )[602,603] ;[603,604] end=605
```

## parses: tree

```
Program[0,605] sourceType="module"
  body[0]: FunctionDeclaration[69,131]
    id: Identifier[78,79] name="f"
    params[0]: Identifier[80,81] name="a"
    params[1]: Identifier[83,84] name="g"
    params[2]: Identifier[86,87] name="u"
    params[3]: Identifier[89,90] name="x"
    body: BlockStatement[92,131]
      body: ReturnStatement[95,129]
        argument: SequenceExpression[102,128]
          expressions[0]: AssignmentExpression[103,124] operator="="
            left: Identifier[103,104] name="x"
            right: ConditionalExpression[107,124]
              test: BinaryExpression[107,116] operator=">="
                left: CallExpression[107,111]
                  callee: Identifier[107,108] name="g"
                  arguments: Identifier[109,110] name="a"
                right: Literal[115,116] value=0 raw="0"
              consequent: Literal[119,120] value=1 raw="1"
              alternate: Literal[123,124] value=2 raw="2"
          expressions[1]: Identifier[127,128] name="x"
  body[1]: FunctionDeclaration[132,184]
    id: Identifier[141,147] name="either"
    params[0]: Identifier[148,149] name="g"
    params[1]: Identifier[151,152] name="x"
    body: BlockStatement[154,184]
      body: ReturnStatement[157,182]
        argument: SequenceExpression[164,181]
          expressions[0]: AssignmentExpression[165,177] operator="="
            left: Identifier[165,166] name="x"
            right: LogicalExpression[169,177] operator="||"
              left: CallExpression[169,172]
                callee: Identifier[169,170] name="g"
              right: Literal[176,177] value=2 raw="2"
          expressions[1]: Identifier[180,181] name="x"
  body[2]: FunctionDeclaration[220,304]
    id: Identifier[229,230] name="h"
    params[0]: Identifier[231,232] name="a"
    params[1]: Identifier[234,235] name="g"
    params[2]: Identifier[237,238] name="u"
    params[3]: Identifier[240,241] name="x"
    body: BlockStatement[243,304]
      body[0]: IfStatement[246,291]
        test: SequenceExpression[251,269]
          expressions[0]: AssignmentExpression[252,260] operator="="
            left: Identifier[252,253] name="u"
            right: CallExpression[256,260]
              callee: Identifier[256,257] name="g"
              arguments: Identifier[258,259] name="a"
          expressions[1]: BinaryExpression[263,269] operator=">="
            left: Identifier[263,264] name="u"
            right: Literal[268,269] value=0 raw="0"
        consequent: ExpressionStatement[272,278]
          expression: AssignmentExpression[272,277] operator="="
            left: Identifier[272,273] name="x"
            right: Literal[276,277] value=1 raw="1"
        alternate: ExpressionStatement[285,291]
          expression: AssignmentExpression[285,290] operator="="
            left: Identifier[285,286] name="x"
            right: Literal[289,290] value=2 raw="2"
      body[1]: ReturnStatement[293,302]
        argument: Identifier[300,301] name="x"
  body[3]: FunctionDeclaration[305,370]
    id: Identifier[314,320] name="folded"
    params[0]: Identifier[321,322] name="g"
    params[1]: Identifier[324,325] name="x"
    params[2]: Identifier[327,328] name="b"
    body: BlockStatement[330,370]
      body: ReturnStatement[333,368]
        argument: CallExpression[340,367]
          callee: Identifier[340,341] name="x"
          arguments: SequenceExpression[343,365]
            expressions[0]: AssignmentExpression[344,359] operator="="
              left: Identifier[344,345] name="b"
              right: ConditionalExpression[348,359]
                test: CallExpression[348,351]
                  callee: Identifier[348,349] name="g"
                consequent: Literal[354,355] value=1 raw="1"
                alternate: Literal[358,359] value=2 raw="2"
            expressions[1]: ArrayExpression[362,365]
              elements: Identifier[363,364] name="b"
  body[4]: FunctionDeclaration[371,402]
    id: Identifier[380,384] name="same"
    params: Identifier[385,386] name="n"
    body: BlockStatement[388,402]
      body: ReturnStatement[391,400]
        argument: Identifier[398,399] name="n"
  body[5]: FunctionDeclaration[403,433]
    id: Identifier[412,416] name="zero"
    body: BlockStatement[419,433]
      body: ReturnStatement[422,431]
        argument: Literal[429,430] value=0 raw="0"
  body[6]: ExpressionStatement[434,533]
    expression: CallExpression[434,532]
      callee: MemberExpression[434,454]
        object: ArrayExpression[434,446]
          elements[0]: Identifier[435,439] name="same"
          elements[1]: Identifier[441,445] name="zero"
        property: Identifier[447,454] name="forEach"
      arguments: FunctionExpression[455,531]
        params: Identifier[465,466] name="g"
        body: BlockStatement[468,531]
          body: ExpressionStatement[471,529]
            expression: CallExpression[471,528]
              callee: MemberExpression[471,482]
                object: Identifier[471,478] name="console"
                property: Identifier[479,482] name="log"
              arguments[0]: CallExpression[483,490]
                callee: Identifier[483,484] name="f"
                arguments[0]: Literal[485,486] value=1 raw="1"
                arguments[1]: Identifier[488,489] name="g"
              arguments[1]: CallExpression[492,501]
                callee: Identifier[492,498] name="either"
                arguments: Identifier[499,500] name="g"
              arguments[2]: CallExpression[503,510]
                callee: Identifier[503,504] name="h"
                arguments[0]: Literal[505,506] value=1 raw="1"
                arguments[1]: Identifier[508,509] name="g"
              arguments[3]: CallExpression[512,527]
                callee: Identifier[512,518] name="folded"
                arguments[0]: Identifier[519,520] name="g"
                arguments[1]: Identifier[522,526] name="same"
  body[7]: ExpressionStatement[534,604]
    expression: CallExpression[534,603]
      callee: MemberExpression[534,545]
        object: Identifier[534,541] name="console"
        property: Identifier[542,545] name="log"
      arguments[0]: CallExpression[546,556]
        callee: Identifier[546,547] name="f"
        arguments[0]: Literal[548,549] value=2 raw="2"
        arguments[1]: Identifier[551,555] name="same"
      arguments[1]: CallExpression[558,570]
        callee: Identifier[558,564] name="either"
        arguments: Identifier[565,569] name="same"
      arguments[2]: CallExpression[572,582]
        callee: Identifier[572,573] name="h"
        arguments[0]: Literal[574,575] value=2 raw="2"
        arguments[1]: Identifier[577,581] name="same"
      arguments[3]: CallExpression[584,602]
        callee: Identifier[584,590] name="folded"
        arguments[0]: Identifier[591,595] name="same"
        arguments[1]: Identifier[597,601] name="same"
```

## prints {"mode":"beautify"}: code

```
function f(a, g, u, x) {
  return x = g(a) >= 0 ? 1 : 2, x;
}
function either(g, x) {
  return x = g() || 2, x;
}
function h(a, g, u, x) {
  if (u = g(a), u >= 0) x = 1; else x = 2;
  return x;
}
function folded(g, x, b) {
  return x((b = g() ? 1 : 2, [b]));
}
function same(n) {
  return n;
}
function zero() {
  return 0;
}
[same, zero].forEach(
  function(g) {
    console.log(f(1, g), either(g), h(1, g), folded(g, same));
  }
);
console.log(f(2, same), either(same), h(2, same), folded(same, same));
```

## prints {"mode":"minify"}: code

```
function f(a,g,u,x){return x=g(a)>=0?1:2,x}function either(g,x){return x=g()||2,x}function h(a,g,u,x){if(u=g(a),u>=0)x=1;else x=2;return x}function folded(g,x,b){return x((b=g()?1:2,[b]))}function same(n){return n}function zero(){return 0}[same,zero].forEach(function(g){console.log(f(1,g),either(g),h(1,g),folded(g,same))});console.log(f(2,same),either(same),h(2,same),folded(same,same));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function f(a,g,u,x){return g(a)>=0?1:2}function either(g,x){return g()||2}function h(a,g,u,x){return(u=g(a),u>=0)?1:2}function folded(g,x,b){return x([g()?1:2])}function same(n){return n}[same,function(){return 0}].forEach(function(g){console.log(f(1,g),either(g),h(1,g),folded(g,same))}),console.log(f(2,same),either(same),h(2,same),folded(same,same));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,g,u,x){return g(a)>=0?1:2}function either(g,x){return g()||2}function h(a,g,u,x){return(u=g(a),u>=0)?1:2}function folded(g,x,b){return x([g()?1:2])}function same(n){return n}function zero(){return 0}[same,zero].forEach(function(g){console.log(f(1,g),either(g),h(1,g),folded(g,same))}),console.log(f(2,same),either(same),h(2,same),folded(same,same));
```

## prints {"mode":"copy"}: code

```
// `return x=v,x` returns `v` whole, though nothing reads the write.
function f(a, g, u, x) {
	return (x = g(a) >= 0 ? 1 : 2), x;
}
function either(g, x) {
	return (x = g() || 2), x;
}
// `f` is what `h` prints as once.
function h(a, g, u, x) {
	if (((u = g(a)), u >= 0)) x = 1;
	else x = 2;
	return x;
}
function folded(g, x, b) {
	return x(((b = g() ? 1 : 2), [b]));
}
function same(n) {
	return n;
}
function zero() {
	return 0;
}
[same, zero].forEach(function (g) {
	console.log(f(1, g), either(g), h(1, g), folded(g, same));
});
console.log(f(2, same), either(same), h(2, same), folded(same, same));

```
