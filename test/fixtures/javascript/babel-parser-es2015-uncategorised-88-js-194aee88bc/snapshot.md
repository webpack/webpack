## tokenizes: tokens

```
import[0,6] name[7,14] name[15,19] string[20,22|21,21]="" ;[22,23] export[24,30] {[31,32] name[33,40] name[41,43] default[44,51] }[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ImportDeclaration[0,23]
    specifiers: ImportDefaultSpecifier[7,14]
      local: Identifier[7,14] name="encrypt"
    source: Literal[20,22] raw="\"\""
  body[1]: ExportNamedDeclaration[24,53]
    specifiers: ExportSpecifier[33,51]
      local: Identifier[33,40] name="encrypt"
      exported: Identifier[44,51] name="default"
```

## prints {"mode":"beautify"}: code

```
import encrypt from "";
export { encrypt as default };
```

## prints {"mode":"minify"}: code

```
import encrypt from"";export{encrypt as default};
```

## prints {"mode":"copy"}: code

```
import encrypt from "";
export { encrypt as default }

```
