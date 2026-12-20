## tokenizes: tokens

```
export[0,6] {[7,8] name[8,11] ,[11,12] name[13,16] }[16,17] name[18,22] string[23,28|24,27]="foo" ;[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExportNamedDeclaration[0,29]
    specifiers[0]: ExportSpecifier[8,11]
      local: Identifier[8,11] name="foo"
      exported: Identifier[8,11] name="foo"
    specifiers[1]: ExportSpecifier[13,16]
      local: Identifier[13,16] name="bar"
      exported: Identifier[13,16] name="bar"
    source: Literal[23,28] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export { foo, bar } from "foo";
```

## prints {"mode":"minify"}: code

```
export{foo,bar}from"foo";
```

## prints {"mode":"copy"}: code

```
export {foo, bar} from "foo";

```
