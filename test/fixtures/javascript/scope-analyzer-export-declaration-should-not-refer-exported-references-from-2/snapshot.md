## tokenizes: tokens

```
export[0,6] {[7,8] name[8,9] name[10,12] name[13,14] }[14,15] name[16,20] string[21,26|22,25]="mod" ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportNamedDeclaration[0,27]
    specifiers: ExportSpecifier[8,14]
      local: Identifier[8,9] name="v"
      exported: Identifier[13,14] name="x"
    source: Literal[21,26] value="mod" raw="\"mod\""
```

## prints {"mode":"beautify"}: code

```
export { v as x } from "mod";
```

## prints {"mode":"minify"}: code

```
export{v as x}from"mod";
```

## prints {"mode":"copy"}: code

```
export {v as x} from "mod";
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
```
