## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,26] name[27,34] .[34,35] name[35,38] ([38,39] ([42,43] name[43,48] name[49,56] ([56,57] string[57,62|58,61]="src" )[62,63] )[63,64] .[64,65] name[65,68] ([68,69] name[69,74] ([75,76] name[76,80] )[80,81] =>[82,84] {[85,86] import[91,97] ([97,98] `[98,99] template[99,101] ${[101,103] name[103,107] }[107,108] template[108,108] `[108,109] )[109,110] ;[110,111] }[114,115] )[115,116] )[117,118] ;[118,119] }[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body: FunctionDeclaration[0,120] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,120]
      body: ExpressionStatement[21,119]
        expression: AwaitExpression[21,118]
          argument: CallExpression[27,118]
            callee: MemberExpression[27,38]
              object: Identifier[27,34] name="Promise"
              property: Identifier[35,38] name="all"
            arguments: CallExpression[42,116]
              callee: MemberExpression[42,68]
                object: AwaitExpression[43,63]
                  argument: CallExpression[49,63]
                    callee: Identifier[49,56] name="readdir"
                    arguments: Literal[57,62] value="src" raw="\"src\""
                property: Identifier[65,68] name="map"
              arguments: ArrowFunctionExpression[69,115] async
                params: Identifier[76,80] name="path"
                body: BlockStatement[85,115]
                  body: ExpressionStatement[91,111]
                    expression: ImportExpression[91,110]
                      source: TemplateLiteral[98,109]
                        quasis[0]: TemplateElement[99,101] value={"raw":"./","cooked":"./"}
                        quasis[1]: TemplateElement[108,108] value={"raw":"","cooked":""} tail
                        expressions: Identifier[103,107] name="path"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  await Promise.all(
    (await readdir("src")).map(
      async path => {
        import(`./${path}`);
      }
    )
  );
}
```

## prints {"mode":"minify"}: code

```
async function f(){await Promise.all((await readdir("src")).map(async path=>{import(`./${path}`)}))}
```

## prints {"mode":"copy"}: code

```
async function f() {
await Promise.all(
  (await readdir("src")).map(async (path) => {
    import(`./${path}`);
  })
);}

```
