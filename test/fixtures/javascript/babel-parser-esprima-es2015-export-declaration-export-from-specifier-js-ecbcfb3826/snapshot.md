## tokenizes: tokens

```
export[0,6] {[7,8] name[8,11] }[11,12] name[13,17] string[18,23|19,22]="foo" ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportNamedDeclaration[0,24]
    specifiers: ExportSpecifier[8,11]
      local: Identifier[8,11] name="foo"
      exported: Identifier[8,11] name="foo"
    source: Literal[18,23] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
export { foo } from "foo";
```

## prints {"mode":"minify"}: code

```
export{foo}from"foo";
```

## prints {"mode":"copy"}: code

```
export {foo} from "foo";

```
