## tokenizes: tokens

```
export[0,6] function[7,15] name[16,20] ([20,21] )[21,22] {[23,24] name[27,37] ([37,38] ([43,44] )[44,45] =>[46,48] {[49,50] name[51,58] .[58,59] name[59,63] ([63,64] {[64,65] }[65,66] ,[66,67] string[68,97|69,96]="Lambda approaching timeout." )[97,98] }[99,100] ,[100,101] name[106,110] .[110,111] name[111,114] ([114,115] name[115,122] .[122,123] name[123,147] ([147,148] )[148,149] +/-[150,151] name[152,167] ,[167,168] num[169,170] )[170,171] ,[171,172] )[175,176] ;[176,177] }[178,179] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body: ExportNamedDeclaration[0,179]
    declaration: FunctionDeclaration[7,179]
      id: Identifier[16,20] name="test"
      body: BlockStatement[23,179]
        body: ExpressionStatement[27,177]
          expression: CallExpression[27,176]
            callee: Identifier[27,37] name="setTimeout"
            arguments[0]: ArrowFunctionExpression[43,100]
              body: BlockStatement[49,100]
                body: ExpressionStatement[51,98]
                  expression: CallExpression[51,98]
                    callee: MemberExpression[51,63]
                      object: Identifier[51,58] name="console"
                      property: Identifier[59,63] name="warn"
                    arguments[0]: ObjectExpression[64,66]
                    arguments[1]: Literal[68,97] value="Lambda approaching timeout." raw="'Lambda approaching timeout.'"
            arguments[1]: CallExpression[106,171]
              callee: MemberExpression[106,114]
                object: Identifier[106,110] name="Math"
                property: Identifier[111,114] name="max"
              arguments[0]: BinaryExpression[115,167] operator="-"
                left: CallExpression[115,149]
                  callee: MemberExpression[115,147]
                    object: Identifier[115,122] name="context"
                    property: Identifier[123,147] name="getRemainingTimeInMillis"
                right: Identifier[152,167] name="WARN_TIMEOUT_MS"
              arguments[1]: Literal[169,170] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
export function test() {
  setTimeout(
    () => {
      console.warn({}, "Lambda approaching timeout.");
    },
    Math.max(context.getRemainingTimeInMillis() - WARN_TIMEOUT_MS, 0)
  );
}
```

## prints {"mode":"minify"}: code

```
export function test(){setTimeout(()=>{console.warn({},"Lambda approaching timeout.")},Math.max(context.getRemainingTimeInMillis()-WARN_TIMEOUT_MS,0))}
```

## prints {"mode":"copy"}: code

```
export function test() {
  setTimeout(
    () => { console.warn({}, 'Lambda approaching timeout.') },
    Math.max(context.getRemainingTimeInMillis() - WARN_TIMEOUT_MS, 0),
  );
}

```
