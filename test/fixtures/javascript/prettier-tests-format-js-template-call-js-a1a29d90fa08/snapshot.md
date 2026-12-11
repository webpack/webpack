## tokenizes: tokens

```
name[0,10] ([10,11] `[11,12] template[12,59] `[59,60] )[60,61] ;[61,62] name[64,74] `[74,75] template[75,122] `[122,123] ;[123,124] new[126,129] name[130,135] ([135,136] name[136,154] `[154,155] template[155,215] `[215,216] )[216,217] ;[217,218] end=219
```

## parses: tree

```
Program[0,219] sourceType="module"
  body[0]: ExpressionStatement[0,62]
    expression: CallExpression[0,61]
      callee: Identifier[0,10] name="insertRule"
      arguments: TemplateLiteral[11,60]
        quasis: TemplateElement[12,59] value={"raw":"*, *:before, *:after {\n  box-sizing: inherit;\n}","cooked":"*, *:before, *:after {\n  box-sizing: inherit;\n}"} tail
  body[1]: ExpressionStatement[64,124]
    expression: TaggedTemplateExpression[64,123]
      tag: Identifier[64,74] name="insertRule"
      quasi: TemplateLiteral[74,123]
        quasis: TemplateElement[75,122] value={"raw":"*, *:before, *:after {\n  box-sizing: inherit;\n}","cooked":"*, *:before, *:after {\n  box-sizing: inherit;\n}"} tail
  body[2]: ExpressionStatement[126,218]
    expression: NewExpression[126,217]
      callee: Identifier[130,135] name="Error"
      arguments: TaggedTemplateExpression[136,216]
        tag: Identifier[136,154] name="formatErrorMessage"
        quasi: TemplateLiteral[154,216]
          quasis: TemplateElement[155,215] value={"raw":"\n  This a really bad error.\n  Which has more than one line.\n","cooked":"\n  This a really bad error.\n  Which has more than one line.\n"} tail
```

## prints {"mode":"beautify"}: code

```
insertRule(`*, *:before, *:after {\n  box-sizing: inherit;\n}`);
insertRule`*, *:before, *:after {
  box-sizing: inherit;
}`;
new Error(formatErrorMessage`
  This a really bad error.
  Which has more than one line.
`);
```

## prints {"mode":"minify"}: code

```
insertRule(`*, *:before, *:after {\n  box-sizing: inherit;\n}`);insertRule`*, *:before, *:after {
  box-sizing: inherit;
}`;new Error(formatErrorMessage`
  This a really bad error.
  Which has more than one line.
`);
```

## prints {"mode":"copy"}: code

```
insertRule(`*, *:before, *:after {
  box-sizing: inherit;
}`);

insertRule`*, *:before, *:after {
  box-sizing: inherit;
}`;

new Error(formatErrorMessage`
  This a really bad error.
  Which has more than one line.
`);

```
