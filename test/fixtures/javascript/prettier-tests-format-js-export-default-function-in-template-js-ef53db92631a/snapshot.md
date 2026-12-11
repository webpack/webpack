## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] function[16,24] name[25,30] ([30,31] )[31,32] {[33,34] }[34,35] )[35,36] `[36,37] template[37,40] `[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExportDefaultDeclaration[0,42]
    declaration: TaggedTemplateExpression[15,41]
      tag: FunctionExpression[16,35]
        id: Identifier[25,30] name="templ"
        body: BlockStatement[33,35]
      quasi: TemplateLiteral[36,41]
        quasis: TemplateElement[37,40] value={"raw":"foo","cooked":"foo"} tail
```

## prints {"mode":"beautify"}: code

```
export default (function templ() {})`foo`;
```

## prints {"mode":"minify"}: code

```
export default(function templ(){})`foo`;
```

## prints {"mode":"copy"}: code

```
export default (function templ() {})`foo`;

```
