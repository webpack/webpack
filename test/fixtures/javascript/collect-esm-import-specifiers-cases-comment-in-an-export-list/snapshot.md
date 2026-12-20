## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] comment[11,18|13,16|11,13]/* }[19,20] name[21,25] string[26,31|27,30]="./a" ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExportNamedDeclaration[0,32]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
    source: Literal[26,31] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export { a } from "./a";
```

## prints {"mode":"minify"}: code

```
export{a}from"./a";
```

## prints {"mode":"copy"}: code

```
export { a /* c */ } from "./a";
```
