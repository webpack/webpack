## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="mod" ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExportNamedDeclaration[0,24]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="x"
      exported: Identifier[9,10] name="x"
    source: Literal[18,23] value="mod" raw="'mod'"
```

## prints {"mode":"beautify"}: code

```
export { x } from "mod";
```

## prints {"mode":"minify"}: code

```
export{x}from"mod";
```

## prints {"mode":"copy"}: code

```
export { x } from 'mod';
```
