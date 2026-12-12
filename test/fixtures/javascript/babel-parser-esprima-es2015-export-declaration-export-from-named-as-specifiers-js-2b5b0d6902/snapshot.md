## tokenizes: tokens

```
export[0,6] {[7,8] name[8,11] name[12,14] default[15,22] ,[22,23] name[24,27] }[27,28] name[29,33] string[34,39|35,38]="foo" ;[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExportNamedDeclaration[0,40]
    specifiers[0]: ExportSpecifier[8,22]
      local: Identifier[8,11] name="foo"
      exported: Identifier[15,22] name="default"
    specifiers[1]: ExportSpecifier[24,27]
      local: Identifier[24,27] name="bar"
      exported: Identifier[24,27] name="bar"
    source: Literal[34,39] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export { foo as default, bar } from "foo";
```

## prints {"mode":"minify"}: code

```
export{foo as default,bar}from"foo";
```

## prints {"mode":"copy"}: code

```
export {foo as default, bar} from "foo";

```
