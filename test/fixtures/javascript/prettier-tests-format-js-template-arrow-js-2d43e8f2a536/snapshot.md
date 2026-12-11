## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] name[6,7] `[7,8] template[8,12] `[12,13] ;[13,14] ([16,17] )[17,18] =>[19,21] `[22,23] template[23,27] `[27,28] ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,13] expression
      body: TaggedTemplateExpression[6,13]
        tag: Identifier[6,7] name="a"
        quasi: TemplateLiteral[7,13]
          quasis: TemplateElement[8,12] value={"raw":"\n\ta\n","cooked":"\n\ta\n"} tail
  body[1]: ExpressionStatement[16,29]
    expression: ArrowFunctionExpression[16,28] expression
      body: TemplateLiteral[22,28]
        quasis: TemplateElement[23,27] value={"raw":"\n\ta\n","cooked":"\n\ta\n"} tail
```

## prints {"mode":"beautify"}: code

```
() => a`
	a
`;
() => `\n\ta\n`;
```

## prints {"mode":"minify"}: code

```
()=>a`
	a
`;()=>`\n\ta\n`;
```

## prints {"mode":"copy"}: code

```
() => a`
	a
`;

() => `
	a
`;

```
