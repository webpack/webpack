## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] name[31,36] ;[36,37] }[38,39] function[40,48] name[49,52] ([52,53] name[53,60] )[60,61] {[62,63] name[65,72] .[72,73] name[73,76] ([76,77] name[77,84] .[84,85] name[85,88] [[88,89] num[89,90] ][90,91] )[91,92] ;[92,93] }[94,95] name[96,100] ([100,101] name[101,104] `[104,105] template[105,106] `[106,107] )[107,108] ;[108,109] name[110,114] ([114,115] name[115,118] `[118,119] template[119,121]="\n" `[121,122] )[122,123] ;[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,13] name="pure"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,39]
      body: ReturnStatement[24,37]
        argument: Identifier[31,36] name="value"
  body[1]: FunctionDeclaration[40,95]
    id: Identifier[49,52] name="tag"
    params: Identifier[53,60] name="strings"
    body: BlockStatement[62,95]
      body: ExpressionStatement[65,93]
        expression: CallExpression[65,92]
          callee: MemberExpression[65,76]
            object: Identifier[65,72] name="console"
            property: Identifier[73,76] name="log"
          arguments: MemberExpression[77,91] computed
            object: MemberExpression[77,88]
              object: Identifier[77,84] name="strings"
              property: Identifier[85,88] name="raw"
            property: Literal[89,90] value=0 raw="0"
  body[2]: ExpressionStatement[96,109]
    expression: CallExpression[96,108]
      callee: Identifier[96,100] name="pure"
      arguments: TaggedTemplateExpression[101,107]
        tag: Identifier[101,104] name="tag"
        quasi: TemplateLiteral[104,107]
          quasis: TemplateElement[105,106] value={"raw":"a","cooked":"a"} tail
  body[3]: ExpressionStatement[110,124]
    expression: CallExpression[110,123]
      callee: Identifier[110,114] name="pure"
      arguments: TaggedTemplateExpression[115,122]
        tag: Identifier[115,118] name="tag"
        quasi: TemplateLiteral[118,122]
          quasis: TemplateElement[119,121] value={"raw":"\\n","cooked":"\n"} tail
```

## prints {"mode":"beautify"}: code

```
function pure(value) {
  return value;
}
function tag(strings) {
  console.log(strings.raw[0]);
}
pure(tag`a`);
pure(tag`\n`);
```

## prints {"mode":"minify"}: code

```
function pure(value){return value}function tag(strings){console.log(strings.raw[0])}pure(tag`a`);pure(tag`\n`);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
function tag(strings){console.log(strings.raw[0])}tag`a`,tag`\n`;
```

## prints {"mode":"copy"}: code

```
function pure(value) {
	return value;
}
function tag(strings) {
	console.log(strings.raw[0]);
}
pure(tag`a`);
pure(tag`\n`);

```
