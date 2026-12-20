## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExportNamedDeclaration[0,13]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
  body[1]: FunctionDeclaration[14,29]
    id: Identifier[23,24] name="a"
    body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
export { a };
function a() {}
```

## prints {"mode":"minify"}: code

```
export{a};function a(){}
```

## prints {"mode":"copy"}: code

```
export { a };
function a() {}

```
