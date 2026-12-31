## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,21|19,20]="b" with[22,26] {[27,28] name[29,33] :[33,34] string[35,41|36,40]="json" }[42,43] ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExportNamedDeclaration[0,44]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
    source: Literal[18,21] value="b" raw="'b'"
    attributes: ImportAttribute[29,41]
      key: Identifier[29,33] name="type"
      value: Literal[35,41] value="json" raw="'json'"
```

## prints {"mode":"beautify"}: code

```
export { a } from "b" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
export{a}from"b"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
export { a } from 'b' with { type: 'json' };
```
