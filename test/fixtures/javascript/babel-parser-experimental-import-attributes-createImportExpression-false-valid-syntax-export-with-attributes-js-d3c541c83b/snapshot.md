## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] name[17,19] name[20,23] }[24,25] name[26,30] string[31,41|32,40]="foo.json" with[42,46] {[47,48] name[49,53] :[53,54] string[55,61|56,60]="json" }[62,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: ExportNamedDeclaration[0,64]
    specifiers: ExportSpecifier[9,23]
      local: Identifier[9,16] name="default"
      exported: Identifier[20,23] name="foo"
    source: Literal[31,41] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[49,61]
      key: Identifier[49,53] name="type"
      value: Literal[55,61] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export { default as foo } from "foo.json" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
export{default as foo}from"foo.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
export { default as foo } from "foo.json" with { type: "json" };

```
