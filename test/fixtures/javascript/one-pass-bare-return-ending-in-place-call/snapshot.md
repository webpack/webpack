## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,133|79,133|77,79]// var[134,137] name[138,139] =[140,141] num[142,143] ;[143,144] var[145,148] name[149,150] =[151,152] num[153,154] ;[154,155] ([156,157] function[157,165] ([166,167] )[167,168] {[169,170] if[172,174] ([175,176] name[176,177] )[177,178] {[179,180] name[183,190] .[190,191] name[191,194] ([194,195] string[195,198|196,197]="a" )[198,199] ;[199,200] return[203,209] ;[209,210] }[212,213] }[214,215] )[215,216] ([216,217] )[217,218] ;[218,219] ([220,221] function[221,229] ([230,231] )[231,232] {[233,234] {[236,237] name[240,247] .[247,248] name[248,251] ([251,252] string[252,255|253,254]="b" )[255,256] ;[256,257] return[260,266] ;[266,267] }[269,270] }[271,272] )[272,273] ([273,274] )[274,275] ;[275,276] ([277,278] function[278,286] ([287,288] )[288,289] {[290,291] if[293,295] ([296,297] name[297,298] )[298,299] ;[299,300] else[302,306] {[307,308] name[311,318] .[318,319] name[319,322] ([322,323] string[323,326|324,325]="c" )[326,327] ;[327,328] return[331,337] ;[337,338] }[340,341] }[342,343] )[343,344] ([344,345] )[345,346] ;[346,347] ([348,349] function[349,357] ([358,359] )[359,360] {[361,362] if[364,366] ([367,368] name[368,369] )[369,370] {[371,372] if[375,377] ([378,379] !/~[379,380] name[380,381] )[381,382] {[383,384] name[388,395] .[395,396] name[396,399] ([399,400] string[400,403|401,402]="d" )[403,404] ;[404,405] return[409,415] ;[415,416] }[419,420] }[422,423] }[424,425] )[425,426] ([426,427] )[427,428] ;[428,429] ([430,431] function[431,439] ([440,441] )[441,442] {[443,444] if[446,448] ([449,450] name[450,451] )[451,452] {[453,454] name[457,464] .[464,465] name[465,468] ([468,469] string[469,472|470,471]="e" )[472,473] ;[473,474] return[477,483] ;[483,484] }[486,487] name[489,496] .[496,497] name[497,500] ([500,501] string[501,504|502,503]="f" )[504,505] ;[505,506] }[507,508] )[508,509] ([509,510] )[510,511] ;[511,512] ([513,514] function[514,522] ([523,524] )[524,525] {[526,527] for[529,532] ([533,534] var[534,537] name[538,539] =[540,541] num[542,543] ;[543,544] name[545,546] </>/<=/>=[547,548] num[549,550] ;[550,551] name[552,553] ++/--[553,555] )[555,556] {[557,558] name[561,568] .[568,569] name[569,572] ([572,573] string[573,576|574,575]="g" ,[576,577] name[578,579] )[579,580] ;[580,581] return[584,590] ;[590,591] }[593,594] }[595,596] )[596,597] ([597,598] )[598,599] ;[599,600] ([601,602] function[602,610] ([611,612] )[612,613] {[614,615] if[617,619] ([620,621] true[621,625] )[625,626] {[627,628] const[631,636] name[637,641] =[642,643] string[644,650|645,649]="PASS" ;[650,651] ([654,655] function[655,663] ([664,665] name[665,669] )[669,670] {[671,672] name[676,683] .[683,684] name[684,687] ([687,688] name[688,692] )[692,693] ;[693,694] }[697,698] )[698,699] ([699,700] name[700,704] )[704,705] ;[705,706] return[709,715] ;[715,716] }[718,719] }[720,721] )[721,722] ([722,723] )[723,724] ;[724,725] end=726
```

## parses: tree

```
Program[0,726] sourceType="module"
  body[0]: VariableDeclaration[134,144] kind="var"
    declarations: VariableDeclarator[138,143]
      id: Identifier[138,139] name="t"
      init: Literal[142,143] value=1 raw="1"
  body[1]: VariableDeclaration[145,155] kind="var"
    declarations: VariableDeclarator[149,154]
      id: Identifier[149,150] name="u"
      init: Literal[153,154] value=0 raw="0"
  body[2]: ExpressionStatement[156,219]
    expression: CallExpression[156,218]
      callee: FunctionExpression[157,215]
        body: BlockStatement[169,215]
          body: IfStatement[172,213]
            test: Identifier[176,177] name="t"
            consequent: BlockStatement[179,213]
              body[0]: ExpressionStatement[183,200]
                expression: CallExpression[183,199]
                  callee: MemberExpression[183,194]
                    object: Identifier[183,190] name="console"
                    property: Identifier[191,194] name="log"
                  arguments: Literal[195,198] value="a" raw="\"a\""
              body[1]: ReturnStatement[203,210]
  body[3]: ExpressionStatement[220,276]
    expression: CallExpression[220,275]
      callee: FunctionExpression[221,272]
        body: BlockStatement[233,272]
          body: BlockStatement[236,270]
            body[0]: ExpressionStatement[240,257]
              expression: CallExpression[240,256]
                callee: MemberExpression[240,251]
                  object: Identifier[240,247] name="console"
                  property: Identifier[248,251] name="log"
                arguments: Literal[252,255] value="b" raw="\"b\""
            body[1]: ReturnStatement[260,267]
  body[4]: ExpressionStatement[277,347]
    expression: CallExpression[277,346]
      callee: FunctionExpression[278,343]
        body: BlockStatement[290,343]
          body: IfStatement[293,341]
            test: Identifier[297,298] name="u"
            consequent: EmptyStatement[299,300]
            alternate: BlockStatement[307,341]
              body[0]: ExpressionStatement[311,328]
                expression: CallExpression[311,327]
                  callee: MemberExpression[311,322]
                    object: Identifier[311,318] name="console"
                    property: Identifier[319,322] name="log"
                  arguments: Literal[323,326] value="c" raw="\"c\""
              body[1]: ReturnStatement[331,338]
  body[5]: ExpressionStatement[348,429]
    expression: CallExpression[348,428]
      callee: FunctionExpression[349,425]
        body: BlockStatement[361,425]
          body: IfStatement[364,423]
            test: Identifier[368,369] name="t"
            consequent: BlockStatement[371,423]
              body: IfStatement[375,420]
                test: UnaryExpression[379,381] prefix operator="!"
                  argument: Identifier[380,381] name="u"
                consequent: BlockStatement[383,420]
                  body[0]: ExpressionStatement[388,405]
                    expression: CallExpression[388,404]
                      callee: MemberExpression[388,399]
                        object: Identifier[388,395] name="console"
                        property: Identifier[396,399] name="log"
                      arguments: Literal[400,403] value="d" raw="\"d\""
                  body[1]: ReturnStatement[409,416]
  body[6]: ExpressionStatement[430,512]
    expression: CallExpression[430,511]
      callee: FunctionExpression[431,508]
        body: BlockStatement[443,508]
          body[0]: IfStatement[446,487]
            test: Identifier[450,451] name="u"
            consequent: BlockStatement[453,487]
              body[0]: ExpressionStatement[457,474]
                expression: CallExpression[457,473]
                  callee: MemberExpression[457,468]
                    object: Identifier[457,464] name="console"
                    property: Identifier[465,468] name="log"
                  arguments: Literal[469,472] value="e" raw="\"e\""
              body[1]: ReturnStatement[477,484]
          body[1]: ExpressionStatement[489,506]
            expression: CallExpression[489,505]
              callee: MemberExpression[489,500]
                object: Identifier[489,496] name="console"
                property: Identifier[497,500] name="log"
              arguments: Literal[501,504] value="f" raw="\"f\""
  body[7]: ExpressionStatement[513,600]
    expression: CallExpression[513,599]
      callee: FunctionExpression[514,596]
        body: BlockStatement[526,596]
          body: ForStatement[529,594]
            init: VariableDeclaration[534,543] kind="var"
              declarations: VariableDeclarator[538,543]
                id: Identifier[538,539] name="i"
                init: Literal[542,543] value=0 raw="0"
            test: BinaryExpression[545,550] operator="<"
              left: Identifier[545,546] name="i"
              right: Literal[549,550] value=2 raw="2"
            update: UpdateExpression[552,555] operator="++"
              argument: Identifier[552,553] name="i"
            body: BlockStatement[557,594]
              body[0]: ExpressionStatement[561,581]
                expression: CallExpression[561,580]
                  callee: MemberExpression[561,572]
                    object: Identifier[561,568] name="console"
                    property: Identifier[569,572] name="log"
                  arguments[0]: Literal[573,576] value="g" raw="\"g\""
                  arguments[1]: Identifier[578,579] name="i"
              body[1]: ReturnStatement[584,591]
  body[8]: ExpressionStatement[601,725]
    expression: CallExpression[601,724]
      callee: FunctionExpression[602,721]
        body: BlockStatement[614,721]
          body: IfStatement[617,719]
            test: Literal[621,625] value=true raw="true"
            consequent: BlockStatement[627,719]
              body[0]: VariableDeclaration[631,651] kind="const"
                declarations: VariableDeclarator[637,650]
                  id: Identifier[637,641] name="name"
                  init: Literal[644,650] value="PASS" raw="\"PASS\""
              body[1]: ExpressionStatement[654,706]
                expression: CallExpression[654,705]
                  callee: FunctionExpression[655,698]
                    params: Identifier[665,669] name="name"
                    body: BlockStatement[671,698]
                      body: ExpressionStatement[676,694]
                        expression: CallExpression[676,693]
                          callee: MemberExpression[676,687]
                            object: Identifier[676,683] name="console"
                            property: Identifier[684,687] name="log"
                          arguments: Identifier[688,692] name="name"
                  arguments: Identifier[700,704] name="name"
              body[2]: ReturnStatement[709,716]
```

## prints {"mode":"beautify"}: code

```
var t = 1;
var u = 0;
(
  function () {
    if (t) {
      console.log("a");
      return;
    }
  }
)();
(
  function () {
    {
      console.log("b");
      return;
    }
  }
)();
(
  function () {
    if (u) ; else {
      console.log("c");
      return;
    }
  }
)();
(
  function () {
    if (t) {
      if (!u) {
        console.log("d");
        return;
      }
    }
  }
)();
(
  function () {
    if (u) {
      console.log("e");
      return;
    }
    console.log("f");
  }
)();
(
  function () {
    for (var i = 0; i < 2; i++) {
      console.log("g", i);
      return;
    }
  }
)();
(
  function () {
    if (true) {
      const name = "PASS";
      (
        function (name) {
          console.log(name);
        }
      )(name);
      return;
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
var t=1;var u=0;(function(){if(t){console.log("a");return}})();(function(){{console.log("b");return}})();(function(){if(u);else{console.log("c");return}})();(function(){if(t){if(!u){console.log("d");return}}})();(function(){if(u){console.log("e");return}console.log("f")})();(function(){for(var i=0;i<2;i++){console.log("g",i);return}})();(function(){if(true){const name="PASS";(function(name){console.log(name)})(name);return}})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("a"),console.log("b"),console.log("c"),console.log("d"),console.log("f"),function(){for(var i=0;i<2;i++){console.log("g",i);return}}(),console.log("PASS");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var t=1,u=0;t&&console.log("a"),console.log("b"),u||console.log("c"),t&&!u&&console.log("d"),function(){u?console.log("e"):console.log("f")}(),function(){for(var i=0;i<2;i++){console.log("g",i);return}}(),console.log("PASS");
```

## prints {"mode":"copy"}: code

```
// A `return` of nothing ending a block that ends a function called in place
// prints nothing, so its statements stand for the call.
var t = 1;
var u = 0;
(function () {
	if (t) {
		console.log("a");
		return;
	}
})();
(function () {
	{
		console.log("b");
		return;
	}
})();
(function () {
	if (u);
	else {
		console.log("c");
		return;
	}
})();
(function () {
	if (t) {
		if (!u) {
			console.log("d");
			return;
		}
	}
})();
(function () {
	if (u) {
		console.log("e");
		return;
	}
	console.log("f");
})();
(function () {
	for (var i = 0; i < 2; i++) {
		console.log("g", i);
		return;
	}
})();
(function () {
	if (true) {
		const name = "PASS";
		(function (name) {
			console.log(name);
		})(name);
		return;
	}
})();

```
