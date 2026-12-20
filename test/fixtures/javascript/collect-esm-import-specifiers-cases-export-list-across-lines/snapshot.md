## tokenizes: tokens

```
export[0,6] {[7,8] name[10,11] ,[11,12] name[14,15] name[16,18] name[19,20] }[21,22] name[23,27] string[28,33|29,32]="./a" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExportNamedDeclaration[0,34]
    specifiers[0]: ExportSpecifier[10,11]
      local: Identifier[10,11] name="a"
      exported: Identifier[10,11] name="a"
    specifiers[1]: ExportSpecifier[14,20]
      local: Identifier[14,15] name="b"
      exported: Identifier[19,20] name="c"
    source: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export { a, b as c } from "./a";
```

## prints {"mode":"minify"}: code

```
export{a,b as c}from"./a";
```

## prints {"mode":"copy"}: code

```
export {
	a,
	b as c
} from "./a";
```
