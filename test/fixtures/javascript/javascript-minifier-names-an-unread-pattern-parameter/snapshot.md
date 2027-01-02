## tokenizes: tokens

```
name[0,10] .[10,11] name[11,14] =[15,16] [[17,18] function[20,28] ([29,30] name[30,31] ,[31,32] {[33,34] name[35,36] }[37,38] )[38,39] {[40,41] return[44,50] name[51,52] ;[52,53] }[55,56] ,[56,57] ([59,60] {[60,61] name[62,63] }[64,65] )[65,66] =>[67,69] num[70,71] ,[71,72] ([74,75] {[75,76] name[77,78] ,[78,79] name[80,81] }[82,83] ,[83,84] {[85,86] name[87,88] }[89,90] ,[90,91] name[92,93] )[93,94] =>[95,97] [[98,99] name[99,100] ,[100,101] name[102,103] ][103,104] ,[104,105] name[107,112] ([113,114] {[114,115] name[116,117] }[118,119] )[119,120] =>[121,123] num[124,125] ,[125,126] comment[128,195|130,195|128,130]// ([197,198] name[198,199] ,[199,200] {[201,202] name[203,204] :[204,205] {[206,207] name[208,209] }[210,211] }[212,213] )[213,214] =>[215,217] name[218,219] ,[219,220] ([222,223] name[223,224] ,[224,225] {[226,227] name[228,229] }[230,231] =[232,233] {[234,235] }[235,236] )[236,237] =>[238,240] name[241,242] ,[242,243] ([245,246] name[246,247] ,[247,248] {[249,250] name[251,252] =[253,254] name[255,262] .[262,263] name[263,266] ([266,267] string[267,276|268,275]="default" )[276,277] }[278,279] )[279,280] =>[281,283] name[284,285] ,[285,286] function[288,296] ([297,298] name[298,299] ,[299,300] {[301,302] name[303,304] }[305,306] )[306,307] {[308,309] return[312,318] name[319,328] .[328,329] name[329,335] ;[335,336] }[338,339] ][340,341] ;[341,342] name[343,350] .[350,351] name[351,354] ([354,355] name[355,358] [[358,359] num[359,360] ][360,361] ([361,362] num[362,363] ,[363,364] {[365,366] }[366,367] )[367,368] ,[368,369] name[370,373] [[373,374] num[374,375] ][375,376] ([376,377] {[377,378] }[378,379] )[379,380] ,[380,381] name[382,385] [[385,386] num[386,387] ][387,388] ([388,389] {[389,390] name[391,392] :[392,393] num[394,395] }[396,397] ,[397,398] {[399,400] }[400,401] ,[401,402] num[403,404] )[404,405] )[405,406] ;[406,407] name[408,415] .[415,416] name[416,419] ([419,420] name[420,423] [[423,424] num[424,425] ][425,426] ([426,427] num[427,428] ,[428,429] {[430,431] name[432,433] :[433,434] {[435,436] }[436,437] }[438,439] )[439,440] ,[440,441] name[442,445] [[445,446] num[446,447] ][447,448] ([448,449] num[449,450] )[450,451] ,[451,452] name[453,456] [[456,457] num[457,458] ][458,459] ([459,460] num[460,461] ,[461,462] {[463,464] }[464,465] )[465,466] ,[466,467] name[468,471] [[471,472] num[472,473] ][473,474] ([474,475] num[475,476] ,[476,477] {[478,479] }[479,480] )[480,481] )[481,482] ;[482,483] end=484
```

## parses: tree

```
Program[0,484] sourceType="module"
  body[0]: ExpressionStatement[0,342]
    expression: AssignmentExpression[0,341] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,14] name="api"
      right: ArrayExpression[17,341]
        elements[0]: FunctionExpression[20,56]
          params[0]: Identifier[30,31] name="a"
          params[1]: ObjectPattern[33,38]
            properties: Property[35,36] shorthand kind="init"
              key: Identifier[35,36] name="u"
              value: Identifier[35,36] name="u"
          body: BlockStatement[40,56]
            body: ReturnStatement[44,53]
              argument: Identifier[51,52] name="a"
        elements[1]: ArrowFunctionExpression[59,71] expression
          params: ObjectPattern[60,65]
            properties: Property[62,63] shorthand kind="init"
              key: Identifier[62,63] name="u"
              value: Identifier[62,63] name="u"
          body: Literal[70,71] value=1 raw="1"
        elements[2]: ArrowFunctionExpression[74,104] expression
          params[0]: ObjectPattern[75,83]
            properties[0]: Property[77,78] shorthand kind="init"
              key: Identifier[77,78] name="a"
              value: Identifier[77,78] name="a"
            properties[1]: Property[80,81] shorthand kind="init"
              key: Identifier[80,81] name="b"
              value: Identifier[80,81] name="b"
          params[1]: ObjectPattern[85,90]
            properties: Property[87,88] shorthand kind="init"
              key: Identifier[87,88] name="c"
              value: Identifier[87,88] name="c"
          params[2]: Identifier[92,93] name="d"
          body: ArrayExpression[98,104]
            elements[0]: Identifier[99,100] name="a"
            elements[1]: Identifier[102,103] name="d"
        elements[3]: ArrowFunctionExpression[107,125] expression async
          params: ObjectPattern[114,119]
            properties: Property[116,117] shorthand kind="init"
              key: Identifier[116,117] name="u"
              value: Identifier[116,117] name="u"
          body: Literal[124,125] value=2 raw="2"
        elements[4]: ArrowFunctionExpression[197,219] expression
          params[0]: Identifier[198,199] name="a"
          params[1]: ObjectPattern[201,213]
            properties: Property[203,211] kind="init"
              key: Identifier[203,204] name="u"
              value: ObjectPattern[206,211]
                properties: Property[208,209] shorthand kind="init"
                  key: Identifier[208,209] name="v"
                  value: Identifier[208,209] name="v"
          body: Identifier[218,219] name="a"
        elements[5]: ArrowFunctionExpression[222,242] expression
          params[0]: Identifier[223,224] name="a"
          params[1]: AssignmentPattern[226,236]
            left: ObjectPattern[226,231]
              properties: Property[228,229] shorthand kind="init"
                key: Identifier[228,229] name="u"
                value: Identifier[228,229] name="u"
            right: ObjectExpression[234,236]
          body: Identifier[241,242] name="a"
        elements[6]: ArrowFunctionExpression[245,285] expression
          params[0]: Identifier[246,247] name="a"
          params[1]: ObjectPattern[249,279]
            properties: Property[251,277] shorthand kind="init"
              key: Identifier[251,252] name="u"
              value: AssignmentPattern[251,277]
                left: Identifier[251,252] name="u"
                right: CallExpression[255,277]
                  callee: MemberExpression[255,266]
                    object: Identifier[255,262] name="console"
                    property: Identifier[263,266] name="log"
                  arguments: Literal[267,276] value="default" raw="\"default\""
          body: Identifier[284,285] name="a"
        elements[7]: FunctionExpression[288,339]
          params[0]: Identifier[298,299] name="a"
          params[1]: ObjectPattern[301,306]
            properties: Property[303,304] shorthand kind="init"
              key: Identifier[303,304] name="u"
              value: Identifier[303,304] name="u"
          body: BlockStatement[308,339]
            body: ReturnStatement[312,336]
              argument: MemberExpression[319,335]
                object: Identifier[319,328] name="arguments"
                property: Identifier[329,335] name="length"
  body[1]: ExpressionStatement[343,407]
    expression: CallExpression[343,406]
      callee: MemberExpression[343,354]
        object: Identifier[343,350] name="console"
        property: Identifier[351,354] name="log"
      arguments[0]: CallExpression[355,368]
        callee: MemberExpression[355,361] computed
          object: Identifier[355,358] name="api"
          property: Literal[359,360] value=0 raw="0"
        arguments[0]: Literal[362,363] value=1 raw="1"
        arguments[1]: ObjectExpression[365,367]
      arguments[1]: CallExpression[370,380]
        callee: MemberExpression[370,376] computed
          object: Identifier[370,373] name="api"
          property: Literal[374,375] value=1 raw="1"
        arguments: ObjectExpression[377,379]
      arguments[2]: CallExpression[382,405]
        callee: MemberExpression[382,388] computed
          object: Identifier[382,385] name="api"
          property: Literal[386,387] value=2 raw="2"
        arguments[0]: ObjectExpression[389,397]
          properties: Property[391,395] kind="init"
            key: Identifier[391,392] name="a"
            value: Literal[394,395] value=1 raw="1"
        arguments[1]: ObjectExpression[399,401]
        arguments[2]: Literal[403,404] value=3 raw="3"
  body[2]: ExpressionStatement[408,483]
    expression: CallExpression[408,482]
      callee: MemberExpression[408,419]
        object: Identifier[408,415] name="console"
        property: Identifier[416,419] name="log"
      arguments[0]: CallExpression[420,440]
        callee: MemberExpression[420,426] computed
          object: Identifier[420,423] name="api"
          property: Literal[424,425] value=4 raw="4"
        arguments[0]: Literal[427,428] value=4 raw="4"
        arguments[1]: ObjectExpression[430,439]
          properties: Property[432,437] kind="init"
            key: Identifier[432,433] name="u"
            value: ObjectExpression[435,437]
      arguments[1]: CallExpression[442,451]
        callee: MemberExpression[442,448] computed
          object: Identifier[442,445] name="api"
          property: Literal[446,447] value=5 raw="5"
        arguments: Literal[449,450] value=5 raw="5"
      arguments[2]: CallExpression[453,466]
        callee: MemberExpression[453,459] computed
          object: Identifier[453,456] name="api"
          property: Literal[457,458] value=6 raw="6"
        arguments[0]: Literal[460,461] value=6 raw="6"
        arguments[1]: ObjectExpression[463,465]
      arguments[3]: CallExpression[468,481]
        callee: MemberExpression[468,474] computed
          object: Identifier[468,471] name="api"
          property: Literal[472,473] value=7 raw="7"
        arguments[0]: Literal[475,476] value=7 raw="7"
        arguments[1]: ObjectExpression[478,480]
```

## prints {"mode":"beautify"}: code

```
globalThis.api = [
  function (a, { u }) {
    return a;
  },
  ({ u }) => 1,
  ({ a, b }, { c }, d) => [a, d],
  async ({ u }) => 2,
  (a, { u: { v } }) => a,
  (a, { u } = {}) => a,
  (a, { u = console.log("default") }) => a,
  function (a, { u }) {
    return arguments.length;
  }
];
console.log(api[0](1, {}), api[1]({}), api[2]({ a: 1 }, {}, 3));
console.log(api[4](4, { u: {} }), api[5](5), api[6](6, {}), api[7](7, {}));
```

## prints {"mode":"minify"}: code

```
globalThis.api=[function(a,{u}){return a},({u})=>1,({a,b},{c},d)=>[a,d],async({u})=>2,(a,{u:{v}})=>a,(a,{u}={})=>a,(a,{u=console.log("default")})=>a,function(a,{u}){return arguments.length}];console.log(api[0](1,{}),api[1]({}),api[2]({a:1},{},3));console.log(api[4](4,{u:{}}),api[5](5),api[6](6,{}),api[7](7,{}));
```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":false}: code

```
globalThis.api=[function(a,u){return a},u=>1,({a},c,d)=>[a,d],async u=>2,(a,{u:{}})=>a,(a,{}={})=>a,(a,{u=console.log("default")})=>a,function(a,{}){return arguments.length}],console.log(api[0](1,{}),api[1]({}),api[2]({a:1},{},3)),console.log(api[4](4,{u:{}}),api[5](5),api[6](6,{}),api[7](7,{}));
```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":true}: code

```
globalThis.api=[function(a,u){return a},a=>1,({a},n,o)=>[a,o],async a=>2,(a,{u:{}})=>a,(a,{}={})=>a,(a,{u=console.log("default")})=>a,function(a,{}){return arguments.length}],console.log(api[0](1,{}),api[1]({}),api[2]({a:1},{},3)),console.log(api[4](4,{u:{}}),api[5](5),api[6](6,{}),api[7](7,{}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
globalThis.api=[function(a,{u}){return a},({u})=>1,({a,b},{c},d)=>[a,d],async({u})=>2,(a,{u:{v}})=>a,(a,{u}={})=>a,(a,{u=console.log("default")})=>a,function(a,{u}){return arguments.length}],console.log(api[0](1,{}),api[1]({}),api[2]({a:1},{},3)),console.log(api[4](4,{u:{}}),api[5](5),api[6](6,{}),api[7](7,{}));
```

## prints {"mode":"copy"}: code

```
globalThis.api = [
	function (a, { u }) {
		return a;
	},
	({ u }) => 1,
	({ a, b }, { c }, d) => [a, d],
	async ({ u }) => 2,
	// Parts that run code, a default and `arguments` keep the pattern.
	(a, { u: { v } }) => a,
	(a, { u } = {}) => a,
	(a, { u = console.log("default") }) => a,
	function (a, { u }) {
		return arguments.length;
	}
];
console.log(api[0](1, {}), api[1]({}), api[2]({ a: 1 }, {}, 3));
console.log(api[4](4, { u: {} }), api[5](5), api[6](6, {}), api[7](7, {}));

```
