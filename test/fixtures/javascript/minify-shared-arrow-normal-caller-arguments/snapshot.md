## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,19] ([19,20] )[20,21] ;[21,22] return[22,28] name[29,30] }[30,31] function[31,39] name[40,45] ([45,46] )[46,47] {[47,48] name[48,53] .[53,54] name[54,60] .[60,61] name[61,70] [[70,71] num[71,72] ][72,73] =[73,74] num[74,75] }[75,76] name[76,86] .[86,87] name[87,93] =[93,94] [[94,95] name[95,96] ([96,97] num[97,98] )[98,99] ,[99,100] name[100,101] ([101,102] num[102,103] )[103,104] ][104,105] ;[105,106] name[107,114] .[114,115] name[115,118] ([118,119] name[119,123] .[123,124] name[124,133] ([133,134] name[134,144] .[144,145] name[145,151] ,[151,152] ([153,154] name[154,157] ,[157,158] name[159,164] )[164,165] =>[166,168] typeof[169,175] name[176,181] ==/!=/===/!==[182,185] string[186,194|187,193]="number" ?[195,196] name[197,203] .[203,204] name[204,206] ([206,207] name[207,212] ,[212,213] +/-[214,215] num[215,216] )[216,217] ?[218,219] string[220,224|221,223]="-0" :[225,226] name[227,233] ([233,234] name[234,239] )[239,240] :[241,242] name[243,248] )[248,249] )[249,250] ;[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,31]
      body[0]: ExpressionStatement[14,22]
        expression: CallExpression[14,21]
          callee: Identifier[14,19] name="touch"
      body[1]: ReturnStatement[22,30]
        argument: Identifier[29,30] name="x"
  body[1]: FunctionDeclaration[31,76]
    id: Identifier[40,45] name="touch"
    body: BlockStatement[47,76]
      body: ExpressionStatement[48,75]
        expression: AssignmentExpression[48,75] operator="="
          left: MemberExpression[48,73] computed
            object: MemberExpression[48,70]
              object: MemberExpression[48,60]
                object: Identifier[48,53] name="touch"
                property: Identifier[54,60] name="caller"
              property: Identifier[61,70] name="arguments"
            property: Literal[71,72] value=0 raw="0"
          right: Literal[74,75] value=9 raw="9"
  body[2]: ExpressionStatement[76,106]
    expression: AssignmentExpression[76,105] operator="="
      left: MemberExpression[76,93]
        object: Identifier[76,86] name="globalThis"
        property: Identifier[87,93] name="result"
      right: ArrayExpression[94,105]
        elements[0]: CallExpression[95,99]
          callee: Identifier[95,96] name="f"
          arguments: Literal[97,98] value=2 raw="2"
        elements[1]: CallExpression[100,104]
          callee: Identifier[100,101] name="f"
          arguments: Literal[102,103] value=2 raw="2"
  body[3]: ExpressionStatement[107,251]
    expression: CallExpression[107,250]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments: CallExpression[119,249]
        callee: MemberExpression[119,133]
          object: Identifier[119,123] name="JSON"
          property: Identifier[124,133] name="stringify"
        arguments[0]: MemberExpression[134,151]
          object: Identifier[134,144] name="globalThis"
          property: Identifier[145,151] name="result"
        arguments[1]: ArrowFunctionExpression[153,248] expression
          params[0]: Identifier[154,157] name="key"
          params[1]: Identifier[159,164] name="value"
          body: ConditionalExpression[169,248]
            test: BinaryExpression[169,194] operator="==="
              left: UnaryExpression[169,181] prefix operator="typeof"
                argument: Identifier[176,181] name="value"
              right: Literal[186,194] value="number" raw="\"number\""
            consequent: ConditionalExpression[197,240]
              test: CallExpression[197,217]
                callee: MemberExpression[197,206]
                  object: Identifier[197,203] name="Object"
                  property: Identifier[204,206] name="is"
                arguments[0]: Identifier[207,212] name="value"
                arguments[1]: UnaryExpression[214,216] prefix operator="-"
                  argument: Literal[215,216] value=0 raw="0"
              consequent: Literal[220,224] value="-0" raw="\"-0\""
              alternate: CallExpression[227,240]
                callee: Identifier[227,233] name="String"
                arguments: Identifier[234,239] name="value"
            alternate: Identifier[243,248] name="value"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  touch();
  return x;
}
function touch() {
  touch.caller.arguments[0] = 9;
}
globalThis.result = [f(2), f(2)];
console.log(
  JSON.stringify(
    globalThis.result,
    (key, value) => typeof value === "number" ? Object.is(
      value,
      -0
    ) ? "-0" : String(value) : value
  )
);
```

## prints {"mode":"minify"}: code

```
function f(x){touch();return x}function touch(){touch.caller.arguments[0]=9}globalThis.result=[f(2),f(2)];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
function f(x){return touch(),x}function touch(){touch.caller.arguments[0]=9}globalThis.result=[f(2),f(2)],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
function f(x){touch();return x}function touch(){touch.caller.arguments[0]=9}globalThis.result=[f(2),f(2)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
