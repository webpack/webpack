## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,25] ,[25,26] name[27,35] )[35,36] {[37,38] name[40,47] .[47,48] name[48,53] ||[54,56] ([57,58] name[58,65] .[65,66] name[66,71] =[72,73] name[74,82] )[82,83] ;[83,84] name[86,93] .[93,94] name[94,98] ??[99,101] ([102,103] name[103,110] .[110,111] name[111,115] =[116,117] string[118,129|119,128]="anonymous" )[129,130] ;[130,131] name[133,140] [[140,141] string[141,147|142,146]="mode" ][147,148] &&[149,151] ([152,153] name[153,160] [[160,161] string[161,167|162,166]="mode" ][167,168] =[169,170] string[171,179|172,178]="strict" )[179,180] ;[180,181] return[183,189] name[190,197] ;[197,198] }[199,200] function[201,209] name[210,215] ([215,216] name[216,221] ,[221,222] name[223,231] )[231,232] {[233,234] name[236,241] ||[242,244] ([245,246] name[246,251] =[252,253] name[254,262] )[262,263] ;[263,264] return[266,272] name[273,278] ;[278,279] }[280,281] name[282,289] .[289,290] name[290,293] ([293,294] name[294,302] ([302,303] {[303,304] name[305,309] :[309,310] string[311,318|312,317]="loose" }[319,320] ,[320,321] num[322,323] )[323,324] ,[324,325] name[326,331] ([331,332] num[332,333] ,[333,334] num[335,336] )[336,337] )[337,338] ;[338,339] end=340
```

## parses: tree

```
Program[0,340] sourceType="module"
  body[0]: FunctionDeclaration[0,200]
    id: Identifier[9,17] name="defaults"
    params[0]: Identifier[18,25] name="options"
    params[1]: Identifier[27,35] name="fallback"
    body: BlockStatement[37,200]
      body[0]: ExpressionStatement[40,84]
        expression: LogicalExpression[40,83] operator="||"
          left: MemberExpression[40,53]
            object: Identifier[40,47] name="options"
            property: Identifier[48,53] name="level"
          right: AssignmentExpression[58,82] operator="="
            left: MemberExpression[58,71]
              object: Identifier[58,65] name="options"
              property: Identifier[66,71] name="level"
            right: Identifier[74,82] name="fallback"
      body[1]: ExpressionStatement[86,131]
        expression: LogicalExpression[86,130] operator="??"
          left: MemberExpression[86,98]
            object: Identifier[86,93] name="options"
            property: Identifier[94,98] name="name"
          right: AssignmentExpression[103,129] operator="="
            left: MemberExpression[103,115]
              object: Identifier[103,110] name="options"
              property: Identifier[111,115] name="name"
            right: Literal[118,129] value="anonymous" raw="\"anonymous\""
      body[2]: ExpressionStatement[133,181]
        expression: LogicalExpression[133,180] operator="&&"
          left: MemberExpression[133,148] computed
            object: Identifier[133,140] name="options"
            property: Literal[141,147] value="mode" raw="\"mode\""
          right: AssignmentExpression[153,179] operator="="
            left: MemberExpression[153,168] computed
              object: Identifier[153,160] name="options"
              property: Literal[161,167] value="mode" raw="\"mode\""
            right: Literal[171,179] value="strict" raw="\"strict\""
      body[3]: ReturnStatement[183,198]
        argument: Identifier[190,197] name="options"
  body[1]: FunctionDeclaration[201,281]
    id: Identifier[210,215] name="first"
    params[0]: Identifier[216,221] name="value"
    params[1]: Identifier[223,231] name="fallback"
    body: BlockStatement[233,281]
      body[0]: ExpressionStatement[236,264]
        expression: LogicalExpression[236,263] operator="||"
          left: Identifier[236,241] name="value"
          right: AssignmentExpression[246,262] operator="="
            left: Identifier[246,251] name="value"
            right: Identifier[254,262] name="fallback"
      body[1]: ReturnStatement[266,279]
        argument: Identifier[273,278] name="value"
  body[2]: ExpressionStatement[282,339]
    expression: CallExpression[282,338]
      callee: MemberExpression[282,293]
        object: Identifier[282,289] name="console"
        property: Identifier[290,293] name="log"
      arguments[0]: CallExpression[294,324]
        callee: Identifier[294,302] name="defaults"
        arguments[0]: ObjectExpression[303,320]
          properties: Property[305,318] kind="init"
            key: Identifier[305,309] name="mode"
            value: Literal[311,318] value="loose" raw="\"loose\""
        arguments[1]: Literal[322,323] value=2 raw="2"
      arguments[1]: CallExpression[326,337]
        callee: Identifier[326,331] name="first"
        arguments[0]: Literal[332,333] value=0 raw="0"
        arguments[1]: Literal[335,336] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function defaults(options, fallback) {
  options.level || (options.level = fallback);
  options.name ?? (options.name = "anonymous");
  options["mode"] && (options["mode"] = "strict");
  return options;
}
function first(value, fallback) {
  value || (value = fallback);
  return value;
}
console.log(defaults({ mode: "loose" }, 2), first(0, 3));
```

## prints {"mode":"minify"}: code

```
function defaults(options,fallback){options.level||(options.level=fallback);options.name??(options.name="anonymous");options["mode"]&&(options["mode"]="strict");return options}function first(value,fallback){value||(value=fallback);return value}console.log(defaults({mode:"loose"},2),first(0,3));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2021}: code

```
function defaults(options,fallback){return options.level||=fallback,options.name??(options.name=`anonymous`),options.mode&&=`strict`,options}function first(value,fallback){return value||=fallback,value}console.log(defaults({mode:`loose`},2),first(0,3));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function defaults(options,fallback){return options.level||(options.level=fallback),options.name??(options.name="anonymous"),options.mode&&(options.mode="strict"),options}function first(value,fallback){return value||(value=fallback),value}console.log(defaults({mode:"loose"},2),first(0,3));
```

## prints {"mode":"copy"}: code

```
function defaults(options, fallback) {
	options.level || (options.level = fallback);
	options.name ?? (options.name = "anonymous");
	options["mode"] && (options["mode"] = "strict");
	return options;
}
function first(value, fallback) {
	value || (value = fallback);
	return value;
}
console.log(defaults({ mode: "loose" }, 2), first(0, 3));

```
