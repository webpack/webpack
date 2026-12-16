## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] function[16,24] ([24,25] )[25,26] {[27,28] }[28,29] +/-[30,31] name[32,35] )[35,36] `[36,37] template[37,37] `[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExportDefaultDeclaration[0,39]
    declaration: TaggedTemplateExpression[15,38]
      tag: BinaryExpression[16,35] operator="+"
        left: FunctionExpression[16,29]
          body: BlockStatement[27,29]
        right: Identifier[32,35] name="foo"
      quasi: TemplateLiteral[36,38]
        quasis: TemplateElement[37,37] value={"raw":"","cooked":""} tail
```

## prints {"mode":"beautify"}: code

```
export default (function () {} + foo)``;
```

## prints {"mode":"minify"}: code

```
export default(function(){}+foo)``;
```

## prints {"mode":"copy"}: code

```
export default (function() {} + foo)``;

```
