## tokenizes: tokens

```
comment[0,70|2,70|0,2]// name[71,78] .[78,79] name[79,82] ([82,83] ([85,86] function[86,94] ([95,96] name[96,97] )[97,98] {[99,100] return[103,109] typeof[110,116] name[117,118] ;[118,119] }[121,122] )[122,123] ([123,124] )[124,125] )[126,127] ;[127,128] name[129,136] .[136,137] name[137,140] ([140,141] ([143,144] function[144,152] name[153,162] ([162,163] name[163,172] )[172,173] {[174,175] return[178,184] typeof[185,191] name[192,201] ;[201,202] }[204,205] )[205,206] ([206,207] )[207,208] )[209,210] ;[210,211] comment[212,288|214,288|212,214]// name[289,296] .[296,297] name[297,300] ([300,301] ([303,304] function[304,312] ([313,314] name[314,315] )[315,316] {[317,318] return[321,327] typeof[328,334] +/-[335,336] name[336,337] ;[337,338] }[340,341] )[341,342] ([342,343] )[343,344] )[345,346] ;[346,347] name[348,355] .[355,356] name[356,359] ([359,360] ([362,363] function[363,371] ([372,373] name[373,374] )[374,375] {[376,377] name[380,384] ([384,385] string[385,392|386,391]="a = 1" )[392,393] ;[393,394] return[397,403] typeof[404,410] name[411,412] ;[412,413] }[415,416] )[416,417] ([417,418] )[418,419] )[420,421] ;[421,422] name[423,430] .[430,431] name[431,434] ([434,435] ([437,438] function[438,446] ([447,448] name[448,449] )[449,450] {[451,452] name[455,464] [[464,465] num[465,466] ][466,467] =[468,469] num[470,471] ;[471,472] return[475,481] typeof[482,488] name[489,490] ;[490,491] }[493,494] )[494,495] ([495,496] )[496,497] )[498,499] ;[499,500] name[501,508] .[508,509] name[509,512] ([512,513] ([515,516] function[516,524] ([525,526] name[526,527] )[527,528] {[529,530] return[533,539] typeof[540,546] name[547,548] ;[548,549] }[551,552] )[552,553] ([553,554] function[554,562] ([563,564] )[564,565] {[566,567] }[567,568] )[568,569] )[570,571] ;[571,572] end=573
```

## parses: tree

```
Program[0,573] sourceType="module"
  body[0]: ExpressionStatement[71,128]
    expression: CallExpression[71,127]
      callee: MemberExpression[71,82]
        object: Identifier[71,78] name="console"
        property: Identifier[79,82] name="log"
      arguments: CallExpression[85,125]
        callee: FunctionExpression[86,122]
          params: Identifier[96,97] name="a"
          body: BlockStatement[99,122]
            body: ReturnStatement[103,119]
              argument: UnaryExpression[110,118] prefix operator="typeof"
                argument: Identifier[117,118] name="a"
  body[1]: ExpressionStatement[129,211]
    expression: CallExpression[129,210]
      callee: MemberExpression[129,140]
        object: Identifier[129,136] name="console"
        property: Identifier[137,140] name="log"
      arguments: CallExpression[143,208]
        callee: FunctionExpression[144,205]
          id: Identifier[153,162] name="long_name"
          params: Identifier[163,172] name="long_name"
          body: BlockStatement[174,205]
            body: ReturnStatement[178,202]
              argument: UnaryExpression[185,201] prefix operator="typeof"
                argument: Identifier[192,201] name="long_name"
  body[2]: ExpressionStatement[289,347]
    expression: CallExpression[289,346]
      callee: MemberExpression[289,300]
        object: Identifier[289,296] name="console"
        property: Identifier[297,300] name="log"
      arguments: CallExpression[303,344]
        callee: FunctionExpression[304,341]
          params: Identifier[314,315] name="a"
          body: BlockStatement[317,341]
            body: ReturnStatement[321,338]
              argument: UnaryExpression[328,337] prefix operator="typeof"
                argument: UnaryExpression[335,337] prefix operator="-"
                  argument: Identifier[336,337] name="a"
  body[3]: ExpressionStatement[348,422]
    expression: CallExpression[348,421]
      callee: MemberExpression[348,359]
        object: Identifier[348,355] name="console"
        property: Identifier[356,359] name="log"
      arguments: CallExpression[362,419]
        callee: FunctionExpression[363,416]
          params: Identifier[373,374] name="a"
          body: BlockStatement[376,416]
            body[0]: ExpressionStatement[380,394]
              expression: CallExpression[380,393]
                callee: Identifier[380,384] name="eval"
                arguments: Literal[385,392] value="a = 1" raw="\"a = 1\""
            body[1]: ReturnStatement[397,413]
              argument: UnaryExpression[404,412] prefix operator="typeof"
                argument: Identifier[411,412] name="a"
  body[4]: ExpressionStatement[423,500]
    expression: CallExpression[423,499]
      callee: MemberExpression[423,434]
        object: Identifier[423,430] name="console"
        property: Identifier[431,434] name="log"
      arguments: CallExpression[437,497]
        callee: FunctionExpression[438,494]
          params: Identifier[448,449] name="a"
          body: BlockStatement[451,494]
            body[0]: ExpressionStatement[455,472]
              expression: AssignmentExpression[455,471] operator="="
                left: MemberExpression[455,467] computed
                  object: Identifier[455,464] name="arguments"
                  property: Literal[465,466] value=0 raw="0"
                right: Literal[470,471] value=1 raw="1"
            body[1]: ReturnStatement[475,491]
              argument: UnaryExpression[482,490] prefix operator="typeof"
                argument: Identifier[489,490] name="a"
  body[5]: ExpressionStatement[501,572]
    expression: CallExpression[501,571]
      callee: MemberExpression[501,512]
        object: Identifier[501,508] name="console"
        property: Identifier[509,512] name="log"
      arguments: CallExpression[515,569]
        callee: FunctionExpression[516,552]
          params: Identifier[526,527] name="x"
          body: BlockStatement[529,552]
            body: ReturnStatement[533,549]
              argument: UnaryExpression[540,548] prefix operator="typeof"
                argument: Identifier[547,548] name="x"
        arguments: FunctionExpression[554,568]
          body: BlockStatement[566,568]
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (a) {
    return typeof a;
  }()
);
console.log(
  function long_name(long_name) {
    return typeof long_name;
  }()
);
console.log(
  function (a) {
    return typeof -a;
  }()
);
console.log(
  function (a) {
    eval("a = 1");
    return typeof a;
  }()
);
console.log(
  function (a) {
    arguments[0] = 1;
    return typeof a;
  }()
);
console.log(
  function (x) {
    return typeof x;
  }(function () {})
);
```

## prints {"mode":"minify"}: code

```
console.log(function(a){return typeof a}());console.log(function long_name(long_name){return typeof long_name}());console.log(function(a){return typeof-a}());console.log(function(a){eval("a = 1");return typeof a}());console.log(function(a){arguments[0]=1;return typeof a}());console.log(function(x){return typeof x}(function(){}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("undefined"),console.log("undefined"),console.log("number"),console.log(function(a){return eval("a = 1"),typeof a}()),console.log(function(a){return arguments[0]=1,typeof a}()),console.log("function");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("undefined"),console.log("undefined"),console.log("number"),console.log(function(a){return eval("a = 1"),typeof a}()),console.log(function(a){return arguments[0]=1,typeof a}()),console.log("function");
```

## prints {"mode":"copy"}: code

```
// A call passing nothing prints as the `typeof` its function returns.
console.log(
	(function (a) {
		return typeof a;
	})()
);
console.log(
	(function long_name(long_name) {
		return typeof long_name;
	})()
);
// A `typeof` of an operation, or of a name something may set, stays a call.
console.log(
	(function (a) {
		return typeof -a;
	})()
);
console.log(
	(function (a) {
		eval("a = 1");
		return typeof a;
	})()
);
console.log(
	(function (a) {
		arguments[0] = 1;
		return typeof a;
	})()
);
console.log(
	(function (x) {
		return typeof x;
	})(function () {})
);

```
