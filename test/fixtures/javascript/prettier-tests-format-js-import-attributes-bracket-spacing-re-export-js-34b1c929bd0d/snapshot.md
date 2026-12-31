## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] name[17,19] name[20,24] }[25,26] name[27,31] string[32,42|33,41]="foo.json" with[43,47] {[48,49] name[50,54] :[54,55] string[56,62|57,61]="json" }[63,64] ;[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: ExportNamedDeclaration[0,65]
    specifiers: ExportSpecifier[9,24]
      local: Identifier[9,16] name="default"
      exported: Identifier[20,24] name="foo2"
    source: Literal[32,42] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[50,62]
      key: Identifier[50,54] name="type"
      value: Literal[56,62] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export { default as foo2 } from "foo.json" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
export{default as foo2}from"foo.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
export { default as foo2 } from "foo.json" with { type: "json" };

```
