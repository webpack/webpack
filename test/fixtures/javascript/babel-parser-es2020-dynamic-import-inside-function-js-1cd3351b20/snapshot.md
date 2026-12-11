## tokenizes: tokens

```
function[0,8] name[9,19] ([19,20] name[20,24] )[24,25] {[26,27] return[30,36] import[37,43] ([43,44] `[44,45] template[45,50] ${[50,52] name[52,56] }[56,57] template[57,60] `[60,61] )[61,62] ;[62,63] }[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: FunctionDeclaration[0,65]
    id: Identifier[9,19] name="loadImport"
    params: Identifier[20,24] name="file"
    body: BlockStatement[26,65]
      body: ReturnStatement[30,63]
        argument: ImportExpression[37,62]
          source: TemplateLiteral[44,61]
            quasis[0]: TemplateElement[45,50] value={"raw":"test/","cooked":"test/"}
            quasis[1]: TemplateElement[57,60] value={"raw":".js","cooked":".js"} tail
            expressions: Identifier[52,56] name="file"
```

## prints {"mode":"beautify"}: code

```
function loadImport(file) {
  return import(`test/${file}.js`);
}
```

## prints {"mode":"minify"}: code

```
function loadImport(file){return import(`test/${file}.js`)}
```

## prints {"mode":"copy"}: code

```
function loadImport(file) {
  return import(`test/${file}.js`);
}

```
