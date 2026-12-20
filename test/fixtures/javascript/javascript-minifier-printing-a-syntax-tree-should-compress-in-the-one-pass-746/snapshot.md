## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[16,22] name[23,26] `[26,27] template[27,27] ${[27,29] name[29,35] ([35,36] name[36,37] )[37,38] }[38,39] template[39,39] `[39,40] ;[40,41] }[42,43] function[44,52] name[53,54] ([54,55] name[55,56] )[56,57] {[58,59] return[60,66] `[67,68] template[68,69] ${[69,71] name[71,77] ([77,78] name[78,79] )[79,80] }[80,81] template[81,81] `[81,82] ;[82,83] }[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="v"
    body: BlockStatement[14,43]
      body: ReturnStatement[16,41]
        argument: TaggedTemplateExpression[23,40]
          tag: Identifier[23,26] name="tag"
          quasi: TemplateLiteral[26,40]
            quasis[0]: TemplateElement[27,27] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[39,39] value={"raw":"","cooked":""} tail
            expressions: CallExpression[29,38]
              callee: Identifier[29,35] name="String"
              arguments: Identifier[36,37] name="v"
  body[1]: FunctionDeclaration[44,85]
    id: Identifier[53,54] name="b"
    params: Identifier[55,56] name="v"
    body: BlockStatement[58,85]
      body: ReturnStatement[60,83]
        argument: TemplateLiteral[67,82]
          quasis[0]: TemplateElement[68,69] value={"raw":"x","cooked":"x"}
          quasis[1]: TemplateElement[81,81] value={"raw":"","cooked":""} tail
          expressions: CallExpression[71,80]
            callee: Identifier[71,77] name="String"
            arguments: Identifier[78,79] name="v"
```

## prints {"mode":"beautify"}: code

```
function a(v) {
  return tag`${String(v)}`;
}
function b(v) {
  return `x${String(v)}`;
}
```

## prints {"mode":"minify"}: code

```
function a(v){return tag`${String(v)}`}function b(v){return`x${String(v)}`}
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtinsEcma":2026,"unsafe":true},"mangle":{"toplevel":false}}: code

```
function a(n){return tag`${n+""}`}function b(n){return`x${n}`}
```

## prints {"mode":"copy"}: code

```
function a(v) { return tag`${String(v)}`; }
function b(v) { return `x${String(v)}`; }

```
