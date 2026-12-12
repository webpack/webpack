## tokenizes: tokens

```
name[0,10] .[10,11] name[11,14] =[15,16] function[17,25] ([26,27] name[27,31] ,[31,32] name[33,41] ,[41,42] name[43,51] ,[51,52] name[53,57] ,[57,58] name[59,63] ,[63,64] name[65,74] ,[74,75] name[76,87] )[87,88] {[89,90] if[92,94] ([95,96] name[96,100] )[100,101] name[104,112] ([112,113] ([113,114] )[114,115] =>[116,118] {[119,120] while[124,129] ([130,131] name[131,135] )[135,136] regexp[137,141|138,140]=/a?/ .[141,142] name[142,146] ([146,147] name[147,151] )[151,152] ;[152,153] }[156,157] )[157,158] ||[159,161] name[162,170] ([170,171] {[171,172] name[173,178] :[178,179] name[180,189] /[190,191] name[192,203] }[204,205] )[205,206] ;[206,207] }[208,209] ;[209,210] function[212,220] name[221,226] ([226,227] name[227,231] ,[231,232] name[233,240] )[240,241] {[242,243] const[245,250] name[251,256] =[257,258] [[259,260] ][260,261] ;[261,262] name[264,274] .[274,275] name[275,278] ([278,279] name[282,286] ,[286,287] ([290,291] )[291,292] =>[293,295] {[296,297] name[301,306] .[306,307] name[307,311] ([311,312] string[312,322|313,321]="register" )[322,323] ;[323,324] return[328,334] name[335,342] ;[342,343] }[346,347] ,[347,348] ([351,352] name[352,357] )[357,358] =>[359,361] name[362,367] .[367,368] name[368,372] ([372,373] name[373,378] )[378,379] ,[379,380] false[383,388] ,[388,389] string[392,394|393,393]="" ,[394,395] num[398,399] ,[399,400] num[403,404] )[406,407] ;[407,408] name[410,417] .[417,418] name[418,421] ([421,422] name[422,426] .[426,427] name[427,436] ([436,437] name[437,442] )[442,443] )[443,444] ;[444,445] }[446,447] name[449,454] ([454,455] false[455,460] ,[460,461] false[462,467] )[467,468] ;[468,469] name[470,475] ([475,476] true[476,480] ,[480,481] false[482,487] )[487,488] ;[488,489] name[490,495] ([495,496] true[496,500] ,[500,501] true[502,506] )[506,507] ;[507,508] end=509
```

## parses: tree

```
Program[0,509] sourceType="module"
  body[0]: ExpressionStatement[0,210]
    expression: AssignmentExpression[0,209] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,14] name="run"
      right: FunctionExpression[17,209]
        params[0]: Identifier[27,31] name="flag"
        params[1]: Identifier[33,41] name="register"
        params[2]: Identifier[43,51] name="fallback"
        params[3]: Identifier[53,57] name="loop"
        params[4]: Identifier[59,63] name="text"
        params[5]: Identifier[65,74] name="numerator"
        params[6]: Identifier[76,87] name="denominator"
        body: BlockStatement[89,209]
          body: IfStatement[92,207]
            test: Identifier[96,100] name="flag"
            consequent: ExpressionStatement[104,207]
              expression: LogicalExpression[104,206] operator="||"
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
                right: CallExpression[162,206]
                  callee: Identifier[162,170] name="fallback"
                  arguments: ObjectExpression[171,205]
                    properties: Property[173,203] kind="init"
                      key: Identifier[173,178] name="value"
                      value: BinaryExpression[180,203] operator="/"
                        left: Identifier[180,189] name="numerator"
                        right: Identifier[192,203] name="denominator"
  body[1]: FunctionDeclaration[212,447]
    id: Identifier[221,226] name="check"
    params[0]: Identifier[227,231] name="flag"
    params[1]: Identifier[233,240] name="handled"
    body: BlockStatement[242,447]
      body[0]: VariableDeclaration[245,262] kind="const"
        declarations: VariableDeclarator[251,261]
          id: Identifier[251,256] name="calls"
          init: ArrayExpression[259,261]
      body[1]: ExpressionStatement[264,408]
        expression: CallExpression[264,407]
          callee: MemberExpression[264,278]
            object: Identifier[264,274] name="globalThis"
            property: Identifier[275,278] name="run"
          arguments[0]: Identifier[282,286] name="flag"
          arguments[1]: ArrowFunctionExpression[290,347]
            body: BlockStatement[296,347]
              body[0]: ExpressionStatement[301,324]
                expression: CallExpression[301,323]
                  callee: MemberExpression[301,311]
                    object: Identifier[301,306] name="calls"
                    property: Identifier[307,311] name="push"
                  arguments: Literal[312,322] value="register" raw="\"register\""
              body[1]: ReturnStatement[328,343]
                argument: Identifier[335,342] name="handled"
          arguments[2]: ArrowFunctionExpression[351,379] expression
            params: Identifier[352,357] name="value"
            body: CallExpression[362,379]
              callee: MemberExpression[362,372]
                object: Identifier[362,367] name="calls"
                property: Identifier[368,372] name="push"
              arguments: Identifier[373,378] name="value"
          arguments[3]: Literal[383,388] value=false raw="false"
          arguments[4]: Literal[392,394] raw="\"\""
          arguments[5]: Literal[398,399] value=8 raw="8"
          arguments[6]: Literal[403,404] value=2 raw="2"
      body[2]: ExpressionStatement[410,445]
        expression: CallExpression[410,444]
          callee: MemberExpression[410,421]
            object: Identifier[410,417] name="console"
            property: Identifier[418,421] name="log"
          arguments: CallExpression[422,443]
            callee: MemberExpression[422,436]
              object: Identifier[422,426] name="JSON"
              property: Identifier[427,436] name="stringify"
            arguments: Identifier[437,442] name="calls"
  body[2]: ExpressionStatement[449,469]
    expression: CallExpression[449,468]
      callee: Identifier[449,454] name="check"
      arguments[0]: Literal[455,460] value=false raw="false"
      arguments[1]: Literal[462,467] value=false raw="false"
  body[3]: ExpressionStatement[470,489]
    expression: CallExpression[470,488]
      callee: Identifier[470,475] name="check"
      arguments[0]: Literal[476,480] value=true raw="true"
      arguments[1]: Literal[482,487] value=false raw="false"
  body[4]: ExpressionStatement[490,508]
    expression: CallExpression[490,507]
      callee: Identifier[490,495] name="check"
      arguments[0]: Literal[496,500] value=true raw="true"
      arguments[1]: Literal[502,506] value=true raw="true"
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
      fallback({ value: numerator / denominator });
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
globalThis.run=function(flag,register,fallback,loop,text,numerator,denominator){if(flag)register(()=>{while(loop)/a?/.test(text)})||fallback({value:numerator/denominator})};function check(flag,handled){const calls=[];globalThis.run(flag,()=>{calls.push("register");return handled},value=>calls.push(value),false,"",8,2);console.log(JSON.stringify(calls))}check(false,false);check(true,false);check(true,true);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
globalThis.run=function(l,e,a,t,r,s,c){if(l)e(()=>{for(;t;)/a?/.test(r)})||a({value:s/c})};function check(l,e){let a=[];globalThis.run(l,()=>(a.push("register"),e),l=>a.push(l),!1,"",8,2),console.log(JSON.stringify(a))}check(!1,!1),check(!0,!1),check(!0,!0);
```

## prints {"mode":"copy"}: code

```
globalThis.run = function (flag, register, fallback, loop, text, numerator, denominator) {
	if (flag)
		register(() => {
			while (loop) /a?/.test(text);
		}) || fallback({ value: numerator / denominator });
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
