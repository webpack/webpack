## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] ,[18,19] name[20,25] )[25,26] {[27,28] if[30,32] ([33,34] name[34,39] )[39,40] name[41,48] .[48,49] name[49,52] ([52,53] string[53,60|54,59]="first" )[60,61] ;[61,62] else[64,68] if[69,71] ([72,73] !/~[73,74] ++/--[74,76] name[76,81] )[81,82] name[83,90] .[90,91] name[91,94] ([94,95] string[95,101|96,100]="zero" )[101,102] ;[102,103] name[105,112] .[112,113] name[113,116] ([116,117] name[117,122] )[122,123] ;[123,124] }[125,126] name[127,130] ([130,131] true[131,135] ,[135,136] num[137,138] )[138,139] ;[139,140] name[141,144] ([144,145] false[145,150] ,[150,151] num[152,153] )[153,154] ;[154,155] name[156,159] ([159,160] false[160,165] ,[165,166] num[167,168] )[168,169] ;[169,170] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body[0]: FunctionDeclaration[0,126]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,18] name="first"
    params[1]: Identifier[20,25] name="count"
    body: BlockStatement[27,126]
      body[0]: IfStatement[30,103]
        test: Identifier[34,39] name="first"
        consequent: ExpressionStatement[41,62]
          expression: CallExpression[41,61]
            callee: MemberExpression[41,52]
              object: Identifier[41,48] name="console"
              property: Identifier[49,52] name="log"
            arguments: Literal[53,60] value="first" raw="\"first\""
        alternate: IfStatement[69,103]
          test: UnaryExpression[73,81] prefix operator="!"
            argument: UpdateExpression[74,81] prefix operator="--"
              argument: Identifier[76,81] name="count"
          consequent: ExpressionStatement[83,103]
            expression: CallExpression[83,102]
              callee: MemberExpression[83,94]
                object: Identifier[83,90] name="console"
                property: Identifier[91,94] name="log"
              arguments: Literal[95,101] value="zero" raw="\"zero\""
      body[1]: ExpressionStatement[105,124]
        expression: CallExpression[105,123]
          callee: MemberExpression[105,116]
            object: Identifier[105,112] name="console"
            property: Identifier[113,116] name="log"
          arguments: Identifier[117,122] name="count"
  body[1]: ExpressionStatement[127,140]
    expression: CallExpression[127,139]
      callee: Identifier[127,130] name="run"
      arguments[0]: Literal[131,135] value=true raw="true"
      arguments[1]: Literal[137,138] value=1 raw="1"
  body[2]: ExpressionStatement[141,155]
    expression: CallExpression[141,154]
      callee: Identifier[141,144] name="run"
      arguments[0]: Literal[145,150] value=false raw="false"
      arguments[1]: Literal[152,153] value=1 raw="1"
  body[3]: ExpressionStatement[156,170]
    expression: CallExpression[156,169]
      callee: Identifier[156,159] name="run"
      arguments[0]: Literal[160,165] value=false raw="false"
      arguments[1]: Literal[167,168] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function run(first, count) {
  if (first) console.log("first"); else if (!--count) console.log("zero");
  console.log(count);
}
run(true, 1);
run(false, 1);
run(false, 2);
```

## prints {"mode":"minify"}: code

```
function run(first,count){if(first)console.log("first");else if(!--count)console.log("zero");console.log(count)}run(true,1);run(false,1);run(false,2);
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function run(first,count){first?console.log("first"):--count||console.log("zero"),console.log(count)}run(!0,1),run(!1,1),run(!1,2);
```

## prints {"mode":"copy"}: code

```
function run(first, count) {
	if (first) console.log("first");
	else if (!--count) console.log("zero");
	console.log(count);
}
run(true, 1);
run(false, 1);
run(false, 2);

```
