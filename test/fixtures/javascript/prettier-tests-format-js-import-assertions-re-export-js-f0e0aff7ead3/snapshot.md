## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] name[17,19] name[20,24] }[25,26] name[27,31] string[32,42|33,41]="foo.json" name[43,49] {[50,51] name[52,56] :[56,57] string[58,64|59,63]="json" }[65,66] ;[66,67] export[68,74] *[75,76] name[77,81] string[82,92|83,91]="foo.json" name[93,99] {[100,101] name[102,106] :[106,107] string[108,114|109,113]="json" }[115,116] ;[116,117] export[118,124] *[125,126] name[127,129] name[130,134] name[135,139] string[140,150|141,149]="foo.json" name[151,157] {[158,159] name[160,164] :[164,165] string[166,172|167,171]="json" }[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: ExportNamedDeclaration[0,67]
    specifiers: ExportSpecifier[9,24]
      local: Identifier[9,16] name="default"
      exported: Identifier[20,24] name="foo2"
    source: Literal[32,42] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[52,64]
      key: Identifier[52,56] name="type"
      value: Literal[58,64] value="json" raw="\"json\""
  body[1]: ExportAllDeclaration[68,117]
    source: Literal[82,92] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[102,114]
      key: Identifier[102,106] name="type"
      value: Literal[108,114] value="json" raw="\"json\""
  body[2]: ExportAllDeclaration[118,175]
    exported: Identifier[130,134] name="foo3"
    source: Literal[140,150] value="foo.json" raw="\"foo.json\""
    attributes: ImportAttribute[160,172]
      key: Identifier[160,164] name="type"
      value: Literal[166,172] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export { default as foo2 } from "foo.json" assert { type: "json" };
export * from "foo.json" assert { type: "json" };
export * as foo3 from "foo.json" assert { type: "json" };
```

## prints {"mode":"minify"}: code

```
export{default as foo2}from"foo.json"assert{type:"json"};export*from"foo.json"assert{type:"json"};export*as foo3 from"foo.json"assert{type:"json"};
```

## prints {"mode":"copy"}: code

```
export { default as foo2 } from "foo.json" assert { type: "json" };
export * from "foo.json" assert { type: "json" };
export * as foo3 from "foo.json" assert { type: "json" };

```
