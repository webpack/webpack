## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] name[17,19] name[20,21] }[22,23] name[24,28] string[29,34|30,33]="foo" with[35,39] {[40,41] name[42,46] :[46,47] string[48,54|49,53]="json" }[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ExportNamedDeclaration[0,56]
    specifiers: ExportSpecifier[9,21]
      local: Identifier[9,16] name="default"
      exported: Identifier[20,21] name="x"
    source: Literal[29,34] value="foo" raw="\"foo\""
    attributes: ImportAttribute[42,54]
      key: Identifier[42,46] name="type"
      value: Literal[48,54] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export { default as x } from "foo" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
export{default as x}from"foo"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
export { default as x } from "foo" with
{ type: "json" }

```
