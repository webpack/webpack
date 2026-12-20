## tokenizes: tokens

```
comment[0,72|2,72|0,2]// function[73,81] name[82,83] ([83,84] name[84,85] ,[85,86] name[87,88] ,[88,89] name[90,91] )[91,92] {[93,94] return[96,102] [[103,104] ++/--[104,106] name[106,107] +/-[108,109] +/-[110,111] name[111,112] ,[112,113] name[114,115] *[116,117] num[118,119] +/-[120,121] +/-[122,123] name[123,124] .[124,125] name[125,126] ,[126,127] name[128,129] ++/--[129,131] +/-[132,133] +/-[134,135] name[135,136] ,[136,137] +/-[138,139] name[139,140] +/-[141,142] +/-[143,144] name[144,145] ([145,146] name[146,147] )[147,148] ,[148,149] name[150,151] +/-[152,153] +/-[154,155] name[155,156] ,[156,157] name[158,159] +/-[160,161] num[162,163] +/-[164,165] +/-[166,167] ([167,168] name[168,169] +/-[170,171] num[172,173] )[173,174] ][174,175] ;[175,176] }[177,178] function[179,187] name[188,189] ([189,190] name[190,191] )[191,192] {[193,194] return[196,202] name[203,204] *[205,206] name[207,208] ;[208,209] }[210,211] function[212,220] name[221,224] ([224,225] name[225,226] ,[226,227] name[228,229] )[229,230] {[231,232] return[234,240] [[241,242] ++/--[242,244] name[244,245] +/-[246,247] +/-[248,249] name[249,250] ,[250,251] name[252,253] *[254,255] name[256,257] +/-[258,259] +/-[260,261] name[261,262] ,[262,263] !/~[264,265] name[265,266] +/-[267,268] +/-[269,270] name[270,271] ([271,272] name[272,273] )[273,274] ][274,275] ;[275,276] }[277,278] name[279,286] .[286,287] name[287,290] ([290,291] name[291,292] ([292,293] num[293,294] ,[294,295] num[296,298] ,[298,299] {[300,301] name[302,303] :[303,304] num[305,306] }[307,308] )[308,309] ,[309,310] name[311,312] ([312,313] num[313,314] ,[314,315] num[316,318] ,[318,319] {[320,321] name[322,323] :[323,324] string[325,328|326,327]="5" }[329,330] )[330,331] )[331,332] ;[332,333] name[334,341] .[341,342] name[342,345] ([345,346] name[346,347] ([347,348] string[348,351|349,350]="3" ,[351,352] string[353,357|354,356]="30" ,[357,358] {[359,360] name[361,362] :[362,363] {[364,365] name[366,373] :[373,374] function[375,383] ([384,385] )[385,386] {[387,388] return[389,395] num[396,397] ;[397,398] }[399,400] }[401,402] }[403,404] )[404,405] )[405,406] ;[406,407] name[408,415] .[415,416] name[416,419] ([419,420] name[420,423] ([423,424] name[424,430] ([430,431] num[431,432] )[432,433] ,[433,434] name[435,441] ([441,442] num[442,444] )[444,445] )[445,446] .[446,447] name[447,451] ([451,452] )[452,453] ,[453,454] name[455,458] ([458,459] name[459,465] ([465,466] num[466,467] )[467,468] ,[468,469] name[470,476] ([476,477] num[477,479] )[479,480] )[480,481] .[481,482] name[482,486] ([486,487] )[487,488] )[488,489] ;[489,490] end=491
```

## parses: tree

```
Program[0,491] sourceType="module"
  body[0]: FunctionDeclaration[73,178]
    id: Identifier[82,83] name="f"
    params[0]: Identifier[84,85] name="a"
    params[1]: Identifier[87,88] name="b"
    params[2]: Identifier[90,91] name="o"
    body: BlockStatement[93,178]
      body: ReturnStatement[96,176]
        argument: ArrayExpression[103,175]
          elements[0]: BinaryExpression[104,112] operator="+"
            left: UpdateExpression[104,107] prefix operator="--"
              argument: Identifier[106,107] name="b"
            right: UnaryExpression[110,112] prefix operator="-"
              argument: Identifier[111,112] name="a"
          elements[1]: BinaryExpression[114,126] operator="+"
            left: BinaryExpression[114,119] operator="*"
              left: Identifier[114,115] name="b"
              right: Literal[118,119] value=2 raw="2"
            right: UnaryExpression[122,126] prefix operator="-"
              argument: MemberExpression[123,126]
                object: Identifier[123,124] name="o"
                property: Identifier[125,126] name="n"
          elements[2]: BinaryExpression[128,136] operator="+"
            left: UpdateExpression[128,131] operator="--"
              argument: Identifier[128,129] name="b"
            right: UnaryExpression[134,136] prefix operator="-"
              argument: Identifier[135,136] name="a"
          elements[3]: BinaryExpression[138,148] operator="+"
            left: UnaryExpression[138,140] prefix operator="-"
              argument: Identifier[139,140] name="b"
            right: UnaryExpression[143,148] prefix operator="-"
              argument: CallExpression[144,148]
                callee: Identifier[144,145] name="g"
                arguments: Identifier[146,147] name="a"
          elements[4]: BinaryExpression[150,156] operator="+"
            left: Identifier[150,151] name="b"
            right: UnaryExpression[154,156] prefix operator="-"
              argument: Identifier[155,156] name="a"
          elements[5]: BinaryExpression[158,174] operator="+"
            left: BinaryExpression[158,163] operator="-"
              left: Identifier[158,159] name="b"
              right: Literal[162,163] value=1 raw="1"
            right: UnaryExpression[166,174] prefix operator="-"
              argument: BinaryExpression[168,173] operator="+"
                left: Identifier[168,169] name="a"
                right: Literal[172,173] value=1 raw="1"
  body[1]: FunctionDeclaration[179,211]
    id: Identifier[188,189] name="g"
    params: Identifier[190,191] name="a"
    body: BlockStatement[193,211]
      body: ReturnStatement[196,209]
        argument: BinaryExpression[203,208] operator="*"
          left: Identifier[203,204] name="a"
          right: Identifier[207,208] name="a"
  body[2]: FunctionDeclaration[212,278]
    id: Identifier[221,224] name="big"
    params[0]: Identifier[225,226] name="a"
    params[1]: Identifier[228,229] name="b"
    body: BlockStatement[231,278]
      body: ReturnStatement[234,276]
        argument: ArrayExpression[241,275]
          elements[0]: BinaryExpression[242,250] operator="+"
            left: UpdateExpression[242,245] prefix operator="--"
              argument: Identifier[244,245] name="b"
            right: UnaryExpression[248,250] prefix operator="-"
              argument: Identifier[249,250] name="a"
          elements[1]: BinaryExpression[252,262] operator="+"
            left: BinaryExpression[252,257] operator="*"
              left: Identifier[252,253] name="b"
              right: Identifier[256,257] name="a"
            right: UnaryExpression[260,262] prefix operator="-"
              argument: Identifier[261,262] name="a"
          elements[2]: BinaryExpression[264,274] operator="+"
            left: UnaryExpression[264,266] prefix operator="~"
              argument: Identifier[265,266] name="b"
            right: UnaryExpression[269,274] prefix operator="-"
              argument: CallExpression[270,274]
                callee: Identifier[270,271] name="g"
                arguments: Identifier[272,273] name="a"
  body[3]: ExpressionStatement[279,333]
    expression: CallExpression[279,332]
      callee: MemberExpression[279,290]
        object: Identifier[279,286] name="console"
        property: Identifier[287,290] name="log"
      arguments[0]: CallExpression[291,309]
        callee: Identifier[291,292] name="f"
        arguments[0]: Literal[293,294] value=1 raw="1"
        arguments[1]: Literal[296,298] value=10 raw="10"
        arguments[2]: ObjectExpression[300,308]
          properties: Property[302,306] kind="init"
            key: Identifier[302,303] name="n"
            value: Literal[305,306] value=4 raw="4"
      arguments[1]: CallExpression[311,331]
        callee: Identifier[311,312] name="f"
        arguments[0]: Literal[313,314] value=2 raw="2"
        arguments[1]: Literal[316,318] value=20 raw="20"
        arguments[2]: ObjectExpression[320,330]
          properties: Property[322,328] kind="init"
            key: Identifier[322,323] name="n"
            value: Literal[325,328] value="5" raw="\"5\""
  body[4]: ExpressionStatement[334,407]
    expression: CallExpression[334,406]
      callee: MemberExpression[334,345]
        object: Identifier[334,341] name="console"
        property: Identifier[342,345] name="log"
      arguments: CallExpression[346,405]
        callee: Identifier[346,347] name="f"
        arguments[0]: Literal[348,351] value="3" raw="\"3\""
        arguments[1]: Literal[353,357] value="30" raw="\"30\""
        arguments[2]: ObjectExpression[359,404]
          properties: Property[361,402] kind="init"
            key: Identifier[361,362] name="n"
            value: ObjectExpression[364,402]
              properties: Property[366,400] kind="init"
                key: Identifier[366,373] name="valueOf"
                value: FunctionExpression[375,400]
                  body: BlockStatement[387,400]
                    body: ReturnStatement[389,398]
                      argument: Literal[396,397] value=6 raw="6"
  body[5]: ExpressionStatement[408,490]
    expression: CallExpression[408,489]
      callee: MemberExpression[408,419]
        object: Identifier[408,415] name="console"
        property: Identifier[416,419] name="log"
      arguments[0]: CallExpression[420,453]
        callee: MemberExpression[420,451]
          object: CallExpression[420,446]
            callee: Identifier[420,423] name="big"
            arguments[0]: CallExpression[424,433]
              callee: Identifier[424,430] name="BigInt"
              arguments: Literal[431,432] value=1 raw="1"
            arguments[1]: CallExpression[435,445]
              callee: Identifier[435,441] name="BigInt"
              arguments: Literal[442,444] value=10 raw="10"
          property: Identifier[447,451] name="join"
      arguments[1]: CallExpression[455,488]
        callee: MemberExpression[455,486]
          object: CallExpression[455,481]
            callee: Identifier[455,458] name="big"
            arguments[0]: CallExpression[459,468]
              callee: Identifier[459,465] name="BigInt"
              arguments: Literal[466,467] value=2 raw="2"
            arguments[1]: CallExpression[470,480]
              callee: Identifier[470,476] name="BigInt"
              arguments: Literal[477,479] value=20 raw="20"
          property: Identifier[482,486] name="join"
```

## prints {"mode":"beautify"}: code

```
function f(a, b, o) {
  return [
    --b + -a,
    b * 2 + -o.n,
    b-- + -a,
    -b + -g(a),
    b + -a,
    b - 1 + -(a + 1)
  ];
}
function g(a) {
  return a * a;
}
function big(a, b) {
  return [--b + -a, b * a + -a, ~b + -g(a)];
}
console.log(f(1, 10, { n: 4 }), f(2, 20, { n: "5" }));
console.log(
  f(
    "3",
    "30",
    {
      n: {
        valueOf: function () {
          return 6;
        },
      },
    }
  )
);
console.log(
  big(BigInt(1), BigInt(10)).join(),
  big(BigInt(2), BigInt(20)).join()
);
```

## prints {"mode":"minify"}: code

```
function f(a,b,o){return[--b+-a,b*2+-o.n,b--+-a,-b+-g(a),b+-a,b-1+-(a+1)]}function g(a){return a*a}function big(a,b){return[--b+-a,b*a+-a,~b+-g(a)]}console.log(f(1,10,{n:4}),f(2,20,{n:"5"}));console.log(f("3","30",{n:{valueOf:function(){return 6}}}));console.log(big(BigInt(1),BigInt(10)).join(),big(BigInt(2),BigInt(20)).join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function f(a,b,o){return[--b-a,b*2-o.n,b---a,-b-g(a),b+-a,b-1+-(a+1)]}function g(a){return a*a}function big(a,b){return[--b-a,b*a-a,~b-g(a)]}console.log(f(1,10,{n:4}),f(2,20,{n:"5"})),console.log(f("3","30",{n:{valueOf:function(){return 6}}})),console.log(big(BigInt(1),BigInt(10)).join(),big(BigInt(2),BigInt(20)).join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,b,o){return[--b-a,b*2-o.n,b---a,-b-g(a),b+-a,b-1+-(a+1)]}function g(a){return a*a}function big(a,b){return[--b-a,b*a-a,~b-g(a)]}console.log(f(1,10,{n:4}),f(2,20,{n:"5"})),console.log(f("3","30",{n:{valueOf:function(){return 6}}})),console.log(big(BigInt(1),BigInt(10)).join(),big(BigInt(2),BigInt(20)).join());
```

## prints {"mode":"copy"}: code

```
// A number plus a negated name, member or call prints as a subtraction.
function f(a, b, o) {
	return [--b + -a, b * 2 + -o.n, b-- + -a, -b + -g(a), b + -a, b - 1 + -(a + 1)];
}
function g(a) {
	return a * a;
}
function big(a, b) {
	return [--b + -a, b * a + -a, ~b + -g(a)];
}
console.log(f(1, 10, { n: 4 }), f(2, 20, { n: "5" }));
console.log(f("3", "30", { n: { valueOf: function () { return 6; } } }));
console.log(big(BigInt(1), BigInt(10)).join(), big(BigInt(2), BigInt(20)).join());

```
