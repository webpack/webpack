## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] name[17,19] name[20,21] }[22,23] name[24,28] string[29,34|30,33]="./a" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExportNamedDeclaration[0,35]
    specifiers: ExportSpecifier[9,21]
      local: Identifier[9,16] name="default"
      exported: Identifier[20,21] name="a"
    source: Literal[29,34] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export { default as a } from "./a";
```

## prints {"mode":"minify"}: code

```
export{default as a}from"./a";
```
