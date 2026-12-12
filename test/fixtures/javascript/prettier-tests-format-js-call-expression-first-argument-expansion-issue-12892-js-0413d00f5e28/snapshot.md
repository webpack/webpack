## tokenizes: tokens

```
name[0,10] ([10,11] ([11,12] )[12,13] =>[14,16] {[17,18] name[21,28] .[28,29] name[29,32] ([32,33] string[33,39|34,38]="test" )[39,40] ;[40,41] }[42,43] ,[43,44] name[45,61] ([61,62] name[65,87] ,[87,88] name[91,113] ,[113,114] name[117,139] ,[139,140] name[143,165] ,[165,166] )[167,168] )[168,169] ;[169,170] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body: ExpressionStatement[0,170]
    expression: CallExpression[0,169]
      callee: Identifier[0,10] name="setTimeout"
      arguments[0]: ArrowFunctionExpression[11,43]
        body: BlockStatement[17,43]
          body: ExpressionStatement[21,41]
            expression: CallExpression[21,40]
              callee: MemberExpression[21,32]
                object: Identifier[21,28] name="console"
                property: Identifier[29,32] name="log"
              arguments: Literal[33,39] value="test" raw="'test'"
      arguments[1]: CallExpression[45,168]
        callee: Identifier[45,61] name="someFunctionCall"
        arguments[0]: Identifier[65,87] name="veryLongParameterName1"
        arguments[1]: Identifier[91,113] name="veryLongParameterName2"
        arguments[2]: Identifier[117,139] name="veryLongParameterName3"
        arguments[3]: Identifier[143,165] name="veryLongParameterName4"
```

## prints {"mode":"beautify"}: code

```
setTimeout(
  () => {
    console.log("test");
  },
  someFunctionCall(
    veryLongParameterName1,
    veryLongParameterName2,
    veryLongParameterName3,
    veryLongParameterName4
  )
);
```

## prints {"mode":"minify"}: code

```
setTimeout(()=>{console.log("test")},someFunctionCall(veryLongParameterName1,veryLongParameterName2,veryLongParameterName3,veryLongParameterName4));
```

## prints {"mode":"copy"}: code

```
setTimeout(() => {
  console.log('test');
}, someFunctionCall(
  veryLongParameterName1,
  veryLongParameterName2,
  veryLongParameterName3,
  veryLongParameterName4,
));

```
