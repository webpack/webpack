## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] ,[17,18] name[19,24] )[24,25] {[26,27] if[32,34] ([35,36] name[36,40] )[40,41] {[42,43] ([52,53] function[53,61] ([62,63] name[63,71] )[71,72] {[73,74] name[87,94] .[94,95] name[95,98] ([98,99] name[99,108] .[108,109] name[109,115] ,[115,116] name[117,125] )[125,126] ;[126,127] }[136,137] )[137,138] ([138,139] name[139,144] )[144,145] ;[145,146] }[151,152] }[153,154] name[155,158] ([158,159] true[159,163] ,[163,164] string[165,172|166,171]="taken" )[172,173] ;[173,174] name[175,178] ([178,179] false[179,184] ,[184,185] string[186,195|187,194]="skipped" )[195,196] ;[196,197] end=198
```

## parses: tree

```
Program[0,198] sourceType="module"
  body[0]: FunctionDeclaration[0,154]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,17] name="flag"
    params[1]: Identifier[19,24] name="value"
    body: BlockStatement[26,154]
      body: IfStatement[32,152]
        test: Identifier[36,40] name="flag"
        consequent: BlockStatement[42,152]
          body: ExpressionStatement[52,146]
            expression: CallExpression[52,145]
              callee: FunctionExpression[53,137]
                params: Identifier[63,71] name="argument"
                body: BlockStatement[73,137]
                  body: ExpressionStatement[87,127]
                    expression: CallExpression[87,126]
                      callee: MemberExpression[87,98]
                        object: Identifier[87,94] name="console"
                        property: Identifier[95,98] name="log"
                      arguments[0]: MemberExpression[99,115]
                        object: Identifier[99,108] name="arguments"
                        property: Identifier[109,115] name="length"
                      arguments[1]: Identifier[117,125] name="argument"
              arguments: Identifier[139,144] name="value"
  body[1]: ExpressionStatement[155,174]
    expression: CallExpression[155,173]
      callee: Identifier[155,158] name="run"
      arguments[0]: Literal[159,163] value=true raw="true"
      arguments[1]: Literal[165,172] value="taken" raw="\"taken\""
  body[2]: ExpressionStatement[175,197]
    expression: CallExpression[175,196]
      callee: Identifier[175,178] name="run"
      arguments[0]: Literal[179,184] value=false raw="false"
      arguments[1]: Literal[186,195] value="skipped" raw="\"skipped\""
```

## prints {"mode":"beautify"}: code

```
function run(flag, value) {
  if (flag) {
    (
      function (argument) {
        console.log(arguments.length, argument);
      }
    )(value);
  }
}
run(true, "taken");
run(false, "skipped");
```

## prints {"mode":"minify"}: code

```
function run(flag,value){if(flag){(function(argument){console.log(arguments.length,argument)})(value)}}run(true,"taken");run(false,"skipped");
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false}: code

```
function run(flag,value){flag&&!function(argument){console.log(arguments.length,argument)}(value)}run(!0,`taken`),run(!1,`skipped`);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":true}: code

```
function run(n,e){n&&!function(n){console.log(arguments.length,n)}(e)}run(!0,`taken`),run(!1,`skipped`);
```

## prints {"mode":"copy"}: code

```
function run(flag, value) {
    if (flag) {
        (function (argument) {
            console.log(arguments.length, argument);
        })(value);
    }
}
run(true, "taken");
run(false, "skipped");

```
