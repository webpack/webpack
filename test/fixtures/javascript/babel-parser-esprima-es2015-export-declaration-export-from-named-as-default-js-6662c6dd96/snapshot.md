## tokenizes: tokens

```
export[0,6] {[7,8] name[8,11] name[12,14] default[15,22] }[22,23] name[24,28] string[29,34|30,33]="foo" ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExportNamedDeclaration[0,35]
    specifiers: ExportSpecifier[8,22]
      local: Identifier[8,11] name="foo"
      exported: Identifier[15,22] name="default"
    source: Literal[29,34] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export { foo as default } from "foo";
```

## prints {"mode":"minify"}: code

```
export{foo as default}from"foo";
```

## prints {"mode":"copy"}: code

```
export {foo as default} from "foo";

```
