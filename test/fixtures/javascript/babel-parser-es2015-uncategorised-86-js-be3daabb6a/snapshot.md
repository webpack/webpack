## tokenizes: tokens

```
export[0,6] {[7,8] name[9,16] }[17,18] function[19,27] name[28,35] ([36,37] )[37,38] {[39,40] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExportNamedDeclaration[0,18]
    specifiers: ExportSpecifier[9,16]
      local: Identifier[9,16] name="encrypt"
      exported: Identifier[9,16] name="encrypt"
  body[1]: FunctionDeclaration[19,41]
    id: Identifier[28,35] name="encrypt"
    body: BlockStatement[39,41]
```

## prints {"mode":"beautify"}: code

```
export { encrypt };
function encrypt() {}
```

## prints {"mode":"minify"}: code

```
export{encrypt};function encrypt(){}
```

## prints {"mode":"copy"}: code

```
export { encrypt }
function encrypt () {}

```
