## tokenizes: tokens

```
comment[0,76|2,76|0,2]// function[77,85] name[86,92] ([92,93] )[93,94] {[95,96] var[98,101] name[102,103] =[104,105] {[106,107] name[108,109] :[109,110] num[111,112] ,[112,113] name[114,115] :[115,116] num[117,118] }[119,120] ;[120,121] return[123,129] ([130,131] function[131,139] ([140,141] name[141,142] )[142,143] {[144,145] return[148,154] {[155,156] name[157,158] :[158,159] name[160,161] .[161,162] name[162,163] ,[163,164] name[165,166] :[166,167] name[168,169] .[169,170] name[170,171] }[172,173] ;[173,174] }[176,177] )[177,178] ([178,179] name[179,180] )[180,181] ;[181,182] }[183,184] name[185,192] .[192,193] name[193,196] ([196,197] name[197,201] .[201,202] name[202,211] ([211,212] name[212,218] ([218,219] )[219,220] )[220,221] )[221,222] ;[222,223] var[224,227] name[228,229] =[230,231] {[232,233] name[234,235] :[235,236] num[237,238] ,[238,239] name[240,241] :[241,242] num[243,244] }[245,246] ;[246,247] name[248,255] .[255,256] name[256,259] ([259,260] name[260,264] .[264,265] name[265,274] ([274,275] ([275,276] function[276,284] ([285,286] name[286,287] )[287,288] {[289,290] return[291,297] [[298,299] name[299,300] .[300,301] name[301,302] ,[302,303] name[304,305] .[305,306] name[306,307] ][307,308] ;[308,309] }[310,311] )[311,312] ([312,313] name[313,314] )[314,315] )[315,316] )[316,317] ;[317,318] function[319,327] name[328,332] ([332,333] )[333,334] {[335,336] var[338,341] name[342,343] =[344,345] {[346,347] name[348,349] :[349,350] num[351,352] }[353,354] ;[354,355] return[357,363] ([364,365] function[365,373] ([374,375] name[375,376] )[376,377] {[378,379] return[380,386] name[387,388] .[388,389] name[389,390] ;[390,391] }[392,393] )[393,394] ([394,395] name[395,396] )[396,397] ;[397,398] }[399,400] name[401,408] .[408,409] name[409,412] ([412,413] name[413,417] ([417,418] )[418,419] )[419,420] ;[420,421] function[422,430] name[431,435] ([435,436] )[436,437] {[438,439] var[441,444] name[445,446] =[447,448] {[449,450] name[451,452] :[452,453] num[454,455] ,[455,456] name[457,458] :[458,459] num[460,461] }[462,463] ;[463,464] return[466,472] ([473,474] function[474,482] ([483,484] name[484,485] )[485,486] {[487,488] name[489,496] .[496,497] name[497,500] ([500,501] name[501,502] .[502,503] name[503,504] )[504,505] ;[505,506] return[507,513] name[514,515] .[515,516] name[516,517] ;[517,518] }[519,520] )[520,521] ([521,522] name[522,523] )[523,524] ;[524,525] }[526,527] name[528,535] .[535,536] name[536,539] ([539,540] name[540,544] ([544,545] )[545,546] )[546,547] ;[547,548] function[549,557] name[558,563] ([563,564] )[564,565] {[566,567] var[569,572] name[573,574] =[575,576] [[577,578] num[578,579] ,[579,580] num[581,582] ][582,583] ;[583,584] return[586,592] ([593,594] ([594,595] name[595,596] )[596,597] =>[598,600] name[601,602] [[602,603] num[603,604] ][604,605] +/-[606,607] name[608,609] [[609,610] num[610,611] ][611,612] )[612,613] ([613,614] name[614,615] )[615,616] ;[616,617] }[618,619] name[620,627] .[627,628] name[628,631] ([631,632] name[632,637] ([637,638] )[638,639] )[639,640] ;[640,641] end=642
```

## parses: tree

```
Program[0,642] sourceType="module"
  body[0]: FunctionDeclaration[77,184]
    id: Identifier[86,92] name="picked"
    body: BlockStatement[95,184]
      body[0]: VariableDeclaration[98,121] kind="var"
        declarations: VariableDeclarator[102,120]
          id: Identifier[102,103] name="o"
          init: ObjectExpression[106,120]
            properties[0]: Property[108,112] kind="init"
              key: Identifier[108,109] name="a"
              value: Literal[111,112] value=1 raw="1"
            properties[1]: Property[114,118] kind="init"
              key: Identifier[114,115] name="b"
              value: Literal[117,118] value=2 raw="2"
      body[1]: ReturnStatement[123,182]
        argument: CallExpression[130,181]
          callee: FunctionExpression[131,177]
            params: Identifier[141,142] name="c"
            body: BlockStatement[144,177]
              body: ReturnStatement[148,174]
                argument: ObjectExpression[155,173]
                  properties[0]: Property[157,163] kind="init"
                    key: Identifier[157,158] name="x"
                    value: MemberExpression[160,163]
                      object: Identifier[160,161] name="c"
                      property: Identifier[162,163] name="a"
                  properties[1]: Property[165,171] kind="init"
                    key: Identifier[165,166] name="y"
                    value: MemberExpression[168,171]
                      object: Identifier[168,169] name="c"
                      property: Identifier[170,171] name="b"
          arguments: Identifier[179,180] name="o"
  body[1]: ExpressionStatement[185,223]
    expression: CallExpression[185,222]
      callee: MemberExpression[185,196]
        object: Identifier[185,192] name="console"
        property: Identifier[193,196] name="log"
      arguments: CallExpression[197,221]
        callee: MemberExpression[197,211]
          object: Identifier[197,201] name="JSON"
          property: Identifier[202,211] name="stringify"
        arguments: CallExpression[212,220]
          callee: Identifier[212,218] name="picked"
  body[2]: VariableDeclaration[224,247] kind="var"
    declarations: VariableDeclarator[228,246]
      id: Identifier[228,229] name="p"
      init: ObjectExpression[232,246]
        properties[0]: Property[234,238] kind="init"
          key: Identifier[234,235] name="a"
          value: Literal[237,238] value=3 raw="3"
        properties[1]: Property[240,244] kind="init"
          key: Identifier[240,241] name="b"
          value: Literal[243,244] value=4 raw="4"
  body[3]: ExpressionStatement[248,318]
    expression: CallExpression[248,317]
      callee: MemberExpression[248,259]
        object: Identifier[248,255] name="console"
        property: Identifier[256,259] name="log"
      arguments: CallExpression[260,316]
        callee: MemberExpression[260,274]
          object: Identifier[260,264] name="JSON"
          property: Identifier[265,274] name="stringify"
        arguments: CallExpression[275,315]
          callee: FunctionExpression[276,311]
            params: Identifier[286,287] name="c"
            body: BlockStatement[289,311]
              body: ReturnStatement[291,309]
                argument: ArrayExpression[298,308]
                  elements[0]: MemberExpression[299,302]
                    object: Identifier[299,300] name="c"
                    property: Identifier[301,302] name="a"
                  elements[1]: MemberExpression[304,307]
                    object: Identifier[304,305] name="c"
                    property: Identifier[306,307] name="b"
          arguments: Identifier[313,314] name="p"
  body[4]: FunctionDeclaration[319,400]
    id: Identifier[328,332] name="once"
    body: BlockStatement[335,400]
      body[0]: VariableDeclaration[338,355] kind="var"
        declarations: VariableDeclarator[342,354]
          id: Identifier[342,343] name="o"
          init: ObjectExpression[346,354]
            properties: Property[348,352] kind="init"
              key: Identifier[348,349] name="a"
              value: Literal[351,352] value=5 raw="5"
      body[1]: ReturnStatement[357,398]
        argument: CallExpression[364,397]
          callee: FunctionExpression[365,393]
            params: Identifier[375,376] name="c"
            body: BlockStatement[378,393]
              body: ReturnStatement[380,391]
                argument: MemberExpression[387,390]
                  object: Identifier[387,388] name="c"
                  property: Identifier[389,390] name="a"
          arguments: Identifier[395,396] name="o"
  body[5]: ExpressionStatement[401,421]
    expression: CallExpression[401,420]
      callee: MemberExpression[401,412]
        object: Identifier[401,408] name="console"
        property: Identifier[409,412] name="log"
      arguments: CallExpression[413,419]
        callee: Identifier[413,417] name="once"
  body[6]: FunctionDeclaration[422,527]
    id: Identifier[431,435] name="more"
    body: BlockStatement[438,527]
      body[0]: VariableDeclaration[441,464] kind="var"
        declarations: VariableDeclarator[445,463]
          id: Identifier[445,446] name="o"
          init: ObjectExpression[449,463]
            properties[0]: Property[451,455] kind="init"
              key: Identifier[451,452] name="a"
              value: Literal[454,455] value=6 raw="6"
            properties[1]: Property[457,461] kind="init"
              key: Identifier[457,458] name="b"
              value: Literal[460,461] value=7 raw="7"
      body[1]: ReturnStatement[466,525]
        argument: CallExpression[473,524]
          callee: FunctionExpression[474,520]
            params: Identifier[484,485] name="c"
            body: BlockStatement[487,520]
              body[0]: ExpressionStatement[489,506]
                expression: CallExpression[489,505]
                  callee: MemberExpression[489,500]
                    object: Identifier[489,496] name="console"
                    property: Identifier[497,500] name="log"
                  arguments: MemberExpression[501,504]
                    object: Identifier[501,502] name="c"
                    property: Identifier[503,504] name="a"
              body[1]: ReturnStatement[507,518]
                argument: MemberExpression[514,517]
                  object: Identifier[514,515] name="c"
                  property: Identifier[516,517] name="b"
          arguments: Identifier[522,523] name="o"
  body[7]: ExpressionStatement[528,548]
    expression: CallExpression[528,547]
      callee: MemberExpression[528,539]
        object: Identifier[528,535] name="console"
        property: Identifier[536,539] name="log"
      arguments: CallExpression[540,546]
        callee: Identifier[540,544] name="more"
  body[8]: FunctionDeclaration[549,619]
    id: Identifier[558,563] name="arrow"
    body: BlockStatement[566,619]
      body[0]: VariableDeclaration[569,584] kind="var"
        declarations: VariableDeclarator[573,583]
          id: Identifier[573,574] name="o"
          init: ArrayExpression[577,583]
            elements[0]: Literal[578,579] value=8 raw="8"
            elements[1]: Literal[581,582] value=9 raw="9"
      body[1]: ReturnStatement[586,617]
        argument: CallExpression[593,616]
          callee: ArrowFunctionExpression[594,612] expression
            params: Identifier[595,596] name="c"
            body: BinaryExpression[601,612] operator="+"
              left: MemberExpression[601,605] computed
                object: Identifier[601,602] name="c"
                property: Literal[603,604] value=0 raw="0"
              right: MemberExpression[608,612] computed
                object: Identifier[608,609] name="c"
                property: Literal[610,611] value=1 raw="1"
          arguments: Identifier[614,615] name="o"
  body[9]: ExpressionStatement[620,641]
    expression: CallExpression[620,640]
      callee: MemberExpression[620,631]
        object: Identifier[620,627] name="console"
        property: Identifier[628,631] name="log"
      arguments: CallExpression[632,639]
        callee: Identifier[632,637] name="arrow"
```

## prints {"mode":"beautify"}: code

```
function picked() {
  var o = { a: 1, b: 2 };
  return function (c) {
    return { x: c.a, y: c.b };
  }(o);
}
console.log(JSON.stringify(picked()));
var p = { a: 3, b: 4 };
console.log(
  JSON.stringify(
    function (c) {
      return [c.a, c.b];
    }(p)
  )
);
function once() {
  var o = { a: 5 };
  return function (c) {
    return c.a;
  }(o);
}
console.log(once());
function more() {
  var o = { a: 6, b: 7 };
  return function (c) {
    console.log(c.a);
    return c.b;
  }(o);
}
console.log(more());
function arrow() {
  var o = [8, 9];
  return ((c) => c[0] + c[1])(o);
}
console.log(arrow());
```

## prints {"mode":"minify"}: code

```
function picked(){var o={a:1,b:2};return function(c){return{x:c.a,y:c.b}}(o)}console.log(JSON.stringify(picked()));var p={a:3,b:4};console.log(JSON.stringify(function(c){return[c.a,c.b]}(p)));function once(){var o={a:5};return function(c){return c.a}(o)}console.log(once());function more(){var o={a:6,b:7};return function(c){console.log(c.a);return c.b}(o)}console.log(more());function arrow(){var o=[8,9];return(c=>c[0]+c[1])(o)}console.log(arrow());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(JSON.stringify(function(){var o={a:1,b:2};return{x:o.a,y:o.b}}())),console.log(JSON.stringify([3,4])),console.log({a:5}.a),console.log(function(c){return console.log(c.a),c.b}({a:6,b:7})),console.log(function(){var o=[8,9];return o[0]+o[1]}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function picked(){var o={a:1,b:2};return{x:o.a,y:o.b}}console.log(JSON.stringify(picked()));var p={a:3,b:4};console.log(JSON.stringify([p.a,p.b]));function once(){return{a:5}.a}console.log(once());function more(){return function(c){return console.log(c.a),c.b}({a:6,b:7})}console.log(more());function arrow(){var o=[8,9];return o[0]+o[1]}console.log(arrow());
```

## prints {"mode":"copy"}: code

```
// A literal passed to a call printing as the value it returns stays a name.
function picked() {
	var o = { a: 1, b: 2 };
	return (function (c) {
		return { x: c.a, y: c.b };
	})(o);
}
console.log(JSON.stringify(picked()));
var p = { a: 3, b: 4 };
console.log(JSON.stringify((function (c) { return [c.a, c.b]; })(p)));
function once() {
	var o = { a: 5 };
	return (function (c) { return c.a; })(o);
}
console.log(once());
function more() {
	var o = { a: 6, b: 7 };
	return (function (c) { console.log(c.a); return c.b; })(o);
}
console.log(more());
function arrow() {
	var o = [8, 9];
	return ((c) => c[0] + c[1])(o);
}
console.log(arrow());

```
