## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] name[17,19] name[20,24] }[25,26] name[27,31] string[32,42|33,41]="foo.json" with[43,47] {[48,49] name[50,54] :[54,55] string[56,62|57,61]="json" }[63,64] ;[64,65] export[66,72] *[73,74] name[75,79] string[80,90|81,89]="foo.json" with[91,95] {[96,97] name[98,102] :[102,103] string[104,110|105,109]="json" }[111,112] ;[112,113] export[114,120] *[121,122] name[123,125] name[126,130] name[131,135] string[136,146|137,145]="foo.json" with[147,151] {[152,153] name[154,158] :[158,159] string[160,166|161,165]="json" }[167,168] ;[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: ExportNamedDeclaration[0,65]
    specifiers: ExportSpecifier[9,24]
      local: Identifier[9,16] name="default"
      exported: Identifier[20,24] name="foo2"
    source: Literal[32,42] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[50,62]
      key: Identifier[50,54] name="type"
      value: Literal[56,62] value="json" raw="\"json\""
  body[1]: ExportAllDeclaration[66,113]
    source: Literal[80,90] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[98,110]
      key: Identifier[98,102] name="type"
      value: Literal[104,110] value="json" raw="\"json\""
  body[2]: ExportAllDeclaration[114,169]
    exported: Identifier[126,130] name="foo3"
    source: Literal[136,146] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[154,166]
      key: Identifier[154,158] name="type"
      value: Literal[160,166] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export { default as foo2 } from "foo.json" with { type: "json" };
export * from "foo.json" with { type: "json" };
export * as foo3 from "foo.json" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
export{default as foo2}from"foo.json"with{type:"json"};export*from"foo.json"with{type:"json"};export*as foo3 from"foo.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
export { default as foo2 } from "foo.json" with { type: "json" };
export * from "foo.json" with { type: "json" };
export * as foo3 from "foo.json" with { type: "json" };

```
