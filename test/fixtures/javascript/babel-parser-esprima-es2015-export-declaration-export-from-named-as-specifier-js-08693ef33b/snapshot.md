## tokenizes: tokens

```
export[0,6] {[7,8] name[8,11] name[12,14] name[15,18] }[18,19] name[20,24] string[25,30|26,29]="foo" ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExportNamedDeclaration[0,31]
    specifiers: ExportSpecifier[8,18]
      local: Identifier[8,11] name="foo"
      exported: Identifier[15,18] name="bar"
    source: Literal[25,30] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export { foo as bar } from "foo";
```

## prints {"mode":"minify"}: code

```
export{foo as bar}from"foo";
```

## prints {"mode":"copy"}: code

```
export {foo as bar} from "foo";

```
