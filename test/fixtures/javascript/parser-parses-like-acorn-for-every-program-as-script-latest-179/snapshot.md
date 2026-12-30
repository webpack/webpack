## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="a" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" }[38,39] ;[39,40] export[41,47] *[48,49] name[50,54] string[55,58|56,57]="b" with[59,63] {[64,65] name[66,70] :[70,71] string[72,78|73,77]="json" }[79,80] ;[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ImportDeclaration[0,40]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="a" raw="'a'"
    attributes: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="'json'"
  body[1]: ExportAllDeclaration[41,81]
    source: Literal[55,58] value="b" raw="'b'"
    attributes: ImportAttribute[66,78]
      key: Identifier[66,70] name="type"
      value: Literal[72,78] value="json" raw="'json'"
```

## prints {"mode":"beautify"}: code

```
import a from "a" with { type: "json" };
export * from "b" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
import a from"a"with{type:"json"};export*from"b"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
import a from 'a' with { type: 'json' }; export * from 'b' with { type: 'json' };
```
