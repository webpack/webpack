## tokenizes: tokens

```
export[0,6] {[7,8] if[9,11] }[12,13] name[14,18] string[19,24|20,23]="foo" end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportNamedDeclaration[0,24]
    specifiers: ExportSpecifier[9,11]
      local: Identifier[9,11] name="if"
      exported: Identifier[9,11] name="if"
    source: Literal[19,24] value="foo" raw="'foo'"
```

## prints {"mode":"beautify"}: code

```
export { if } from "foo";
```

## prints {"mode":"minify"}: code

```
export{if}from"foo";
```

## prints {"mode":"copy"}: code

```
export { if } from 'foo'

```
