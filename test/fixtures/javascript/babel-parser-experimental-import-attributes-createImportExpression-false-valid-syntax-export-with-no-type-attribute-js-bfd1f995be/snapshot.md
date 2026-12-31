## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] }[17,18] name[19,23] string[24,34|25,33]="foo.json" with[35,39] {[40,41] name[42,46] :[46,47] string[48,54|49,53]="true" }[55,56] ;[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ExportNamedDeclaration[0,57]
    specifiers: ExportSpecifier[9,16]
      local: Identifier[9,16] name="default"
      exported: Identifier[9,16] name="default"
    source: Literal[24,34] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[42,54]
      key: Identifier[42,46] name="lazy"
      value: Literal[48,54] value="true" raw="\"true\""
```

## prints {"mode":"beautify"}: code

```
export { default } from "foo.json" with { lazy: "true" };
```

## prints {"mode":"minify"}: code

```
export{default}from"foo.json"with{lazy:"true"};
```

## prints {"mode":"copy"}: code

```
export { default } from "foo.json" with { lazy: "true" };

```
