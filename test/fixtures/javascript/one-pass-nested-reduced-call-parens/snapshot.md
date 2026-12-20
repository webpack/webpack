## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,138|80,138|78,80]// var[139,142] name[143,144] =[145,146] num[147,148] ;[148,149] name[150,157] .[157,158] name[158,161] ([161,162] ([164,165] function[165,173] ([174,175] )[175,176] {[177,178] return[181,187] ([188,189] function[189,197] ([198,199] )[199,200] {[201,202] return[206,212] !/~[213,214] name[214,215] ;[215,216] }[219,220] )[220,221] ([221,222] )[222,223] ;[223,224] }[226,227] )[227,228] ([228,229] )[229,230] .[230,231] name[231,239] ([239,240] )[240,241] )[242,243] ;[243,244] name[245,252] .[252,253] name[253,256] ([256,257] ([259,260] function[260,268] ([269,270] )[270,271] {[272,273] return[276,282] ([283,284] function[284,292] ([293,294] )[294,295] {[296,297] return[301,307] name[308,309] +/-[310,311] num[312,313] ;[313,314] }[317,318] )[318,319] ([319,320] )[320,321] ;[321,322] }[324,325] )[325,326] ([326,327] )[327,328] *[329,330] num[331,332] )[333,334] ;[334,335] name[336,343] .[343,344] name[344,347] ([347,348] ([350,351] function[351,359] ([360,361] name[361,362] )[362,363] {[364,365] return[368,374] ([375,376] function[376,384] ([385,386] name[386,387] )[387,388] {[389,390] return[394,400] name[401,402] ==/!=/===/!==[403,406] name[407,416] ;[416,417] }[420,421] )[421,422] ([422,423] )[423,424] ;[424,425] }[427,428] )[428,429] ([429,430] num[430,431] )[431,432] )[433,434] ;[434,435] name[436,443] .[443,444] name[444,447] ([447,448] ([450,451] function[451,459] ([460,461] )[461,462] {[463,464] return[467,473] ([474,475] function[475,483] ([484,485] )[485,486] {[487,488] return[492,498] ([499,500] function[500,508] ([509,510] )[510,511] {[512,513] return[518,524] typeof[525,531] name[532,539] ;[539,540] }[544,545] )[545,546] ([546,547] )[547,548] ;[548,549] }[552,553] )[553,554] ([554,555] )[555,556] ;[556,557] }[559,560] )[560,561] ([561,562] )[562,563] .[563,564] name[564,570] )[571,572] ;[572,573] name[574,581] .[581,582] name[582,585] ([585,586] ([588,589] function[589,597] ([598,599] )[599,600] {[601,602] return[605,611] ([612,613] function[613,621] ([622,623] )[623,624] {[625,626] return[630,636] num[637,640] ;[640,641] }[644,645] )[645,646] ([646,647] )[647,648] ;[648,649] }[651,652] )[652,653] ([653,654] )[654,655] .[655,656] name[656,663] ([663,664] num[664,665] )[665,666] )[667,668] ;[668,669] end=670
```

## parses: tree

```
Program[0,670] sourceType="module"
  body[0]: VariableDeclaration[139,149] kind="var"
    declarations: VariableDeclarator[143,148]
      id: Identifier[143,144] name="x"
      init: Literal[147,148] value=0 raw="0"
  body[1]: ExpressionStatement[150,244]
    expression: CallExpression[150,243]
      callee: MemberExpression[150,161]
        object: Identifier[150,157] name="console"
        property: Identifier[158,161] name="log"
      arguments: CallExpression[164,241]
        callee: MemberExpression[164,239]
          object: CallExpression[164,230]
            callee: FunctionExpression[165,227]
              body: BlockStatement[177,227]
                body: ReturnStatement[181,224]
                  argument: CallExpression[188,223]
                    callee: FunctionExpression[189,220]
                      body: BlockStatement[201,220]
                        body: ReturnStatement[206,216]
                          argument: UnaryExpression[213,215] prefix operator="!"
                            argument: Identifier[214,215] name="x"
          property: Identifier[231,239] name="toString"
  body[2]: ExpressionStatement[245,335]
    expression: CallExpression[245,334]
      callee: MemberExpression[245,256]
        object: Identifier[245,252] name="console"
        property: Identifier[253,256] name="log"
      arguments: BinaryExpression[259,332] operator="*"
        left: CallExpression[259,328]
          callee: FunctionExpression[260,325]
            body: BlockStatement[272,325]
              body: ReturnStatement[276,322]
                argument: CallExpression[283,321]
                  callee: FunctionExpression[284,318]
                    body: BlockStatement[296,318]
                      body: ReturnStatement[301,314]
                        argument: BinaryExpression[308,313] operator="+"
                          left: Identifier[308,309] name="x"
                          right: Literal[312,313] value=1 raw="1"
        right: Literal[331,332] value=2 raw="2"
  body[3]: ExpressionStatement[336,435]
    expression: CallExpression[336,434]
      callee: MemberExpression[336,347]
        object: Identifier[336,343] name="console"
        property: Identifier[344,347] name="log"
      arguments: CallExpression[350,432]
        callee: FunctionExpression[351,428]
          params: Identifier[361,362] name="a"
          body: BlockStatement[364,428]
            body: ReturnStatement[368,425]
              argument: CallExpression[375,424]
                callee: FunctionExpression[376,421]
                  params: Identifier[386,387] name="a"
                  body: BlockStatement[389,421]
                    body: ReturnStatement[394,417]
                      argument: BinaryExpression[401,416] operator="==="
                        left: Identifier[401,402] name="a"
                        right: Identifier[407,416] name="undefined"
        arguments: Literal[430,431] value=2 raw="2"
  body[4]: ExpressionStatement[436,573]
    expression: CallExpression[436,572]
      callee: MemberExpression[436,447]
        object: Identifier[436,443] name="console"
        property: Identifier[444,447] name="log"
      arguments: MemberExpression[450,570]
        object: CallExpression[450,563]
          callee: FunctionExpression[451,560]
            body: BlockStatement[463,560]
              body: ReturnStatement[467,557]
                argument: CallExpression[474,556]
                  callee: FunctionExpression[475,553]
                    body: BlockStatement[487,553]
                      body: ReturnStatement[492,549]
                        argument: CallExpression[499,548]
                          callee: FunctionExpression[500,545]
                            body: BlockStatement[512,545]
                              body: ReturnStatement[518,540]
                                argument: UnaryExpression[525,539] prefix operator="typeof"
                                  argument: Identifier[532,539] name="console"
        property: Identifier[564,570] name="length"
  body[5]: ExpressionStatement[574,669]
    expression: CallExpression[574,668]
      callee: MemberExpression[574,585]
        object: Identifier[574,581] name="console"
        property: Identifier[582,585] name="log"
      arguments: CallExpression[588,666]
        callee: MemberExpression[588,663]
          object: CallExpression[588,655]
            callee: FunctionExpression[589,652]
              body: BlockStatement[601,652]
                body: ReturnStatement[605,649]
                  argument: CallExpression[612,648]
                    callee: FunctionExpression[613,645]
                      body: BlockStatement[625,645]
                        body: ReturnStatement[630,641]
                          argument: Literal[637,640] value=1.5 raw="1.5"
          property: Identifier[656,663] name="toFixed"
        arguments: Literal[664,665] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var x = 0;
console.log(
  function () {
    return function () {
      return !x;
    }();
  }()
    .toString()
);
console.log(
  function () {
      return function () {
        return x + 1;
      }();
    }() *
    2
);
console.log(
  function (a) {
    return function (a) {
      return a === undefined;
    }();
  }(2)
);
console.log(
  function () {
    return function () {
      return function () {
        return typeof console;
      }();
    }();
  }()
    .length
);
console.log(
  function () {
    return function () {
      return 1.5;
    }();
  }()
    .toFixed(2)
);
```

## prints {"mode":"minify"}: code

```
var x=0;console.log(function(){return function(){return!x}()}().toString());console.log(function(){return function(){return x+1}()}()*2);console.log(function(a){return function(a){return a===undefined}()}(2));console.log(function(){return function(){return function(){return typeof console}()}()}().length);console.log(function(){return function(){return 1.5}()}().toFixed(2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("true"),console.log(2),console.log(!0),console.log((typeof console).length),console.log("1.50");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=0;console.log((!x).toString()),console.log((x+1)*2),console.log(!0),console.log((typeof console).length),console.log("1.50");
```

## prints {"mode":"copy"}: code

```
// A call printing as what a function it returns calls in place returns takes
// the parentheses that value needs where the outer call is.
var x = 0;
console.log(
	(function () {
		return (function () {
			return !x;
		})();
	})().toString()
);
console.log(
	(function () {
		return (function () {
			return x + 1;
		})();
	})() * 2
);
console.log(
	(function (a) {
		return (function (a) {
			return a === undefined;
		})();
	})(2)
);
console.log(
	(function () {
		return (function () {
			return (function () {
				return typeof console;
			})();
		})();
	})().length
);
console.log(
	(function () {
		return (function () {
			return 1.5;
		})();
	})().toFixed(2)
);

```
