## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] name[22,26] ([26,27] )[27,28] ;[28,29] }[30,31] name[32,35] ([35,36] ([36,37] )[37,38] =>[39,41] {[42,43] name[45,48] name[49,54] ;[54,55] ([57,58] {[58,59] [[60,61] regexp[61,64|62,63]=/a/ .[64,65] name[65,71] ][71,72] :[72,73] name[74,79] =[80,81] regexp[82,85|83,84]=/b/ .[85,86] name[86,92] }[93,94] =[95,96] {[97,98] }[98,99] )[99,100] ;[100,101] name[103,110] .[110,111] name[111,114] ([114,115] name[115,120] )[120,121] ;[121,122] ([124,125] {[125,126] [[127,128] string[128,131|129,130]="E" ][131,132] :[132,133] name[134,139] }[140,141] =[142,143] {[144,145] name[146,147] :[147,148] string[149,152|150,151]="c" }[153,154] )[154,155] ;[155,156] name[158,165] .[165,166] name[166,169] ([169,170] name[170,175] )[175,176] ;[176,177] }[178,179] )[179,180] ;[180,181] end=182
```

## parses: tree

```
Program[0,182] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,12] name="run"
    params: Identifier[13,17] name="body"
    body: BlockStatement[19,31]
      body: ExpressionStatement[22,29]
        expression: CallExpression[22,28]
          callee: Identifier[22,26] name="body"
  body[1]: ExpressionStatement[32,181]
    expression: CallExpression[32,180]
      callee: Identifier[32,35] name="run"
      arguments: ArrowFunctionExpression[36,179]
        body: BlockStatement[42,179]
          body[0]: VariableDeclaration[45,55] kind="let"
            declarations: VariableDeclarator[49,54]
              id: Identifier[49,54] name="value"
          body[1]: ExpressionStatement[57,101]
            expression: AssignmentExpression[58,99] operator="="
              left: ObjectPattern[58,94]
                properties: Property[60,92] computed kind="init"
                  key: MemberExpression[61,71]
                    object: Literal[61,64] raw="/a/"
                    property: Identifier[65,71] name="source"
                  value: AssignmentPattern[74,92]
                    left: Identifier[74,79] name="value"
                    right: MemberExpression[82,92]
                      object: Literal[82,85] raw="/b/"
                      property: Identifier[86,92] name="source"
              right: ObjectExpression[97,99]
          body[2]: ExpressionStatement[103,122]
            expression: CallExpression[103,121]
              callee: MemberExpression[103,114]
                object: Identifier[103,110] name="console"
                property: Identifier[111,114] name="log"
              arguments: Identifier[115,120] name="value"
          body[3]: ExpressionStatement[124,156]
            expression: AssignmentExpression[125,154] operator="="
              left: ObjectPattern[125,141]
                properties: Property[127,139] computed kind="init"
                  key: Literal[128,131] value="E" raw="\"E\""
                  value: Identifier[134,139] name="value"
              right: ObjectExpression[144,154]
                properties: Property[146,152] kind="init"
                  key: Identifier[146,147] name="E"
                  value: Literal[149,152] value="c" raw="\"c\""
          body[4]: ExpressionStatement[158,177]
            expression: CallExpression[158,176]
              callee: MemberExpression[158,169]
                object: Identifier[158,165] name="console"
                property: Identifier[166,169] name="log"
              arguments: Identifier[170,175] name="value"
```

## prints {"mode":"beautify"}: code

```
function run(body) {
  body();
}
run(() => {
  let value;
  ({ [/a/.source]: value = /b/.source } = {});
  console.log(value);
  ({ ["E"]: value } = { E: "c" });
  console.log(value);
});
```

## prints {"mode":"minify"}: code

```
function run(body){body()}run(()=>{let value;({[/a/.source]:value=/b/.source}={});console.log(value);({["E"]:value}={E:"c"});console.log(value)});
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
(()=>{let o;({a:o="b"}={}),console.log(o),({E:o}={E:"c"}),console.log(o)})();
```

## prints {"mode":"copy"}: code

```
function run(body) {
	body();
}
run(() => {
	let value;
	({ [/a/.source]: value = /b/.source } = {});
	console.log(value);
	({ ["E"]: value } = { E: "c" });
	console.log(value);
});

```
