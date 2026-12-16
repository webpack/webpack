## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] }[14,15] export[17,23] {[24,25] name[26,27] }[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: FunctionDeclaration[0,15]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,15]
  body[1]: ExportNamedDeclaration[17,30]
    specifiers: ExportSpecifier[26,27]
      local: Identifier[26,27] name="a"
      exported: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
function a() {}

export { a };
```

## prints {"mode":"minify"}: code

```
function a(){}export{a};
```

## prints {"mode":"copy"}: code

```
function a() {}

export { a };
```
