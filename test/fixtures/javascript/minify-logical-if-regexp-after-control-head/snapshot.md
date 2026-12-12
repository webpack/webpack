## tokenizes: tokens

```
name[0,10] .[10,11] name[11,14] =[15,16] function[17,25] ([26,27] name[27,31] ,[31,32] name[33,41] ,[41,42] name[43,51] ,[51,52] name[53,57] ,[57,58] name[59,63] ,[63,64] name[65,74] ,[74,75] name[76,87] )[87,88] {[89,90] if[92,94] ([95,96] name[96,100] )[100,101] name[104,112] ([112,113] ([113,114] )[114,115] =>[116,118] {[119,120] while[124,129] ([130,131] name[131,135] )[135,136] regexp[137,141|138,140]=/a?/ .[141,142] name[142,146] ([146,147] name[147,151] )[151,152] ;[152,153] }[156,157] )[157,158] ||[159,161] name[162,170] ([170,171] name[171,180] /[181,182] name[183,194] )[194,195] ;[195,196] }[197,198] ;[198,199] function[201,209] name[210,215] ([215,216] name[216,220] ,[220,221] name[222,229] )[229,230] {[231,232] const[234,239] name[240,245] =[246,247] [[248,249] ][249,250] ;[250,251] name[253,263] .[263,264] name[264,267] ([267,268] name[271,275] ,[275,276] ([279,280] )[280,281] =>[282,284] {[285,286] name[290,295] .[295,296] name[296,300] ([300,301] string[301,311|302,310]="register" )[311,312] ;[312,313] return[317,323] name[324,331] ;[331,332] }[335,336] ,[336,337] ([340,341] name[341,346] )[346,347] =>[348,350] name[351,356] .[356,357] name[357,361] ([361,362] name[362,367] )[367,368] ,[368,369] false[372,377] ,[377,378] string[381,383|382,382]="" ,[383,384] num[387,388] ,[388,389] num[392,393] )[395,396] ;[396,397] name[399,406] .[406,407] name[407,410] ([410,411] name[411,415] .[415,416] name[416,425] ([425,426] name[426,431] )[431,432] )[432,433] ;[433,434] }[435,436] name[438,443] ([443,444] false[444,449] ,[449,450] false[451,456] )[456,457] ;[457,458] name[459,464] ([464,465] true[465,469] ,[469,470] false[471,476] )[476,477] ;[477,478] name[479,484] ([484,485] true[485,489] ,[489,490] true[491,495] )[495,496] ;[496,497] end=498
```

## parses: tree

```
Program[0,498] sourceType="module"
  body[0]: ExpressionStatement[0,199]
    expression: AssignmentExpression[0,198] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,14] name="run"
      right: FunctionExpression[17,198]
        params[0]: Identifier[27,31] name="flag"
        params[1]: Identifier[33,41] name="register"
        params[2]: Identifier[43,51] name="fallback"
        params[3]: Identifier[53,57] name="loop"
        params[4]: Identifier[59,63] name="text"
        params[5]: Identifier[65,74] name="numerator"
        params[6]: Identifier[76,87] name="denominator"
        body: BlockStatement[89,198]
          body: IfStatement[92,196]
            test: Identifier[96,100] name="flag"
            consequent: ExpressionStatement[104,196]
              expression: LogicalExpression[104,195] operator="||"
                left: CallExpression[104,158]
                  callee: Identifier[104,112] name="register"
                  arguments: ArrowFunctionExpression[113,157]
                    body: BlockStatement[119,157]
                      body: WhileStatement[124,153]
                        test: Identifier[131,135] name="loop"
                        body: ExpressionStatement[137,153]
                          expression: CallExpression[137,152]
                            callee: MemberExpression[137,146]
                              object: Literal[137,141] raw="/a?/"
                              property: Identifier[142,146] name="test"
                            arguments: Identifier[147,151] name="text"
                right: CallExpression[162,195]
                  callee: Identifier[162,170] name="fallback"
                  arguments: BinaryExpression[171,194] operator="/"
                    left: Identifier[171,180] name="numerator"
                    right: Identifier[183,194] name="denominator"
  body[1]: FunctionDeclaration[201,436]
    id: Identifier[210,215] name="check"
    params[0]: Identifier[216,220] name="flag"
    params[1]: Identifier[222,229] name="handled"
    body: BlockStatement[231,436]
      body[0]: VariableDeclaration[234,251] kind="const"
        declarations: VariableDeclarator[240,250]
          id: Identifier[240,245] name="calls"
          init: ArrayExpression[248,250]
      body[1]: ExpressionStatement[253,397]
        expression: CallExpression[253,396]
          callee: MemberExpression[253,267]
            object: Identifier[253,263] name="globalThis"
            property: Identifier[264,267] name="run"
          arguments[0]: Identifier[271,275] name="flag"
          arguments[1]: ArrowFunctionExpression[279,336]
            body: BlockStatement[285,336]
              body[0]: ExpressionStatement[290,313]
                expression: CallExpression[290,312]
                  callee: MemberExpression[290,300]
                    object: Identifier[290,295] name="calls"
                    property: Identifier[296,300] name="push"
                  arguments: Literal[301,311] value="register" raw="\"register\""
              body[1]: ReturnStatement[317,332]
                argument: Identifier[324,331] name="handled"
          arguments[2]: ArrowFunctionExpression[340,368] expression
            params: Identifier[341,346] name="value"
            body: CallExpression[351,368]
              callee: MemberExpression[351,361]
                object: Identifier[351,356] name="calls"
                property: Identifier[357,361] name="push"
              arguments: Identifier[362,367] name="value"
          arguments[3]: Literal[372,377] value=false raw="false"
          arguments[4]: Literal[381,383] raw="\"\""
          arguments[5]: Literal[387,388] value=8 raw="8"
          arguments[6]: Literal[392,393] value=2 raw="2"
      body[2]: ExpressionStatement[399,434]
        expression: CallExpression[399,433]
          callee: MemberExpression[399,410]
            object: Identifier[399,406] name="console"
            property: Identifier[407,410] name="log"
          arguments: CallExpression[411,432]
            callee: MemberExpression[411,425]
              object: Identifier[411,415] name="JSON"
              property: Identifier[416,425] name="stringify"
            arguments: Identifier[426,431] name="calls"
  body[2]: ExpressionStatement[438,458]
    expression: CallExpression[438,457]
      callee: Identifier[438,443] name="check"
      arguments[0]: Literal[444,449] value=false raw="false"
      arguments[1]: Literal[451,456] value=false raw="false"
  body[3]: ExpressionStatement[459,478]
    expression: CallExpression[459,477]
      callee: Identifier[459,464] name="check"
      arguments[0]: Literal[465,469] value=true raw="true"
      arguments[1]: Literal[471,476] value=false raw="false"
  body[4]: ExpressionStatement[479,497]
    expression: CallExpression[479,496]
      callee: Identifier[479,484] name="check"
      arguments[0]: Literal[485,489] value=true raw="true"
      arguments[1]: Literal[491,495] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
globalThis.run =
  function(flag, register, fallback, loop, text, numerator, denominator) {
    if (flag) register(
        () => {
          while (loop) /a?/.test(text);
        }
      ) ||
      fallback(numerator / denominator);
  };
function check(flag, handled) {
  const calls = [];
  globalThis.run(
    flag,
    () => {
      calls.push("register");
      return handled;
    },
    value => calls.push(value),
    false,
    "",
    8,
    2
  );
  console.log(JSON.stringify(calls));
}
check(false, false);
check(true, false);
check(true, true);
```

## prints {"mode":"minify"}: code

```
globalThis.run=function(flag,register,fallback,loop,text,numerator,denominator){if(flag)register(()=>{while(loop)/a?/.test(text)})||fallback(numerator/denominator)};function check(flag,handled){const calls=[];globalThis.run(flag,()=>{calls.push("register");return handled},value=>calls.push(value),false,"",8,2);console.log(JSON.stringify(calls))}check(false,false);check(true,false);check(true,true);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
globalThis.run=function(l,e,a,t,r,s,c){if(l)e(()=>{for(;t;)/a?/.test(r)})||a(s/c)};function check(l,e){let a=[];globalThis.run(l,()=>(a.push("register"),e),l=>a.push(l),!1,"",8,2),console.log(JSON.stringify(a))}check(!1,!1),check(!0,!1),check(!0,!0);
```

## prints {"mode":"copy"}: code

```
globalThis.run = function (flag, register, fallback, loop, text, numerator, denominator) {
	if (flag)
		register(() => {
			while (loop) /a?/.test(text);
		}) || fallback(numerator / denominator);
};

function check(flag, handled) {
	const calls = [];
	globalThis.run(
		flag,
		() => {
			calls.push("register");
			return handled;
		},
		(value) => calls.push(value),
		false,
		"",
		8,
		2
	);
	console.log(JSON.stringify(calls));
}

check(false, false);
check(true, false);
check(true, true);

```
