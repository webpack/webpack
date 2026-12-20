## tokenizes: tokens

```
export[0,6] {[7,8] name[9,12] }[13,14] name[15,19] string[20,30|21,29]="foo.json" ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExportNamedDeclaration[0,31]
    specifiers: ExportSpecifier[9,12]
      local: Identifier[9,12] name="foo"
      exported: Identifier[9,12] name="foo"
    source: Literal[20,30] value="foo.json" raw="\"foo.json\""
```

## prints {"mode":"beautify"}: code

```
export { foo } from "foo.json";
```

## prints {"mode":"minify"}: code

```
export{foo}from"foo.json";
```

## prints {"mode":"copy"}: code

```
export { foo } from "foo.json";

```
