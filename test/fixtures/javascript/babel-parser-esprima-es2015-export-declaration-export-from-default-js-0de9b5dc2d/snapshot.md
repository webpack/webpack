## tokenizes: tokens

```
export[0,6] {[7,8] default[8,15] }[15,16] name[17,21] string[22,27|23,26]="foo" ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExportNamedDeclaration[0,28]
    specifiers: ExportSpecifier[8,15]
      local: Identifier[8,15] name="default"
      exported: Identifier[8,15] name="default"
    source: Literal[22,27] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export { default } from "foo";
```

## prints {"mode":"minify"}: code

```
export{default}from"foo";
```

## prints {"mode":"copy"}: code

```
export {default} from "foo";

```
