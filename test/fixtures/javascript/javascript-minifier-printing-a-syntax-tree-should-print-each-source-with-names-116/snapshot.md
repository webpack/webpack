## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="b" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" ,[37,38] name[39,44] :[44,45] string[46,49|47,48]="x" }[50,51] ;[51,52] export[53,59] {[60,61] name[62,63] }[64,65] name[66,70] string[71,74|72,73]="d" with[75,79] {[80,81] name[82,86] :[86,87] string[88,94|89,93]="json" ,[94,95] name[96,101] :[101,102] string[103,106|104,105]="y" }[107,108] ;[108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: ImportDeclaration[0,52]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="b" raw="'b'"
    attributes[0]: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="'json'"
    attributes[1]: ImportAttribute[39,49]
      key: Identifier[39,44] name="other"
      value: Literal[46,49] value="x" raw="'x'"
  body[1]: ExportNamedDeclaration[53,109]
    specifiers: ExportSpecifier[62,63]
      local: Identifier[62,63] name="c"
      exported: Identifier[62,63] name="c"
    source: Literal[71,74] value="d" raw="'d'"
    attributes[0]: ImportAttribute[82,94]
      key: Identifier[82,86] name="type"
      value: Literal[88,94] value="json" raw="'json'"
    attributes[1]: ImportAttribute[96,106]
      key: Identifier[96,101] name="other"
      value: Literal[103,106] value="y" raw="'y'"
```

## prints {"mode":"beautify"}: code

```
import a from "b" with { type: "json", other: "x" };
export { c } from "d" with { type: "json", other: "y" };
```

## prints {"mode":"minify"}: code

```
import a from"b"with{type:"json",other:"x"};export{c}from"d"with{type:"json",other:"y"};
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
import"b"with{type:"json",other:"x"};export{c}from"d"with{type:"json",other:"y"};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
import"b"with{type:"json",other:"x"};export{c}from"d"with{type:"json",other:"y"};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
import'b'with{type:'json',other:'x'};export{c}from'd'with{type:'json',other:'y'};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
import"b"with{type:"json",other:"x"}
export{c}from"d"with{type:"json",other:"y"}

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
import"b"with{type:"json",other:"x"};export{c}from"d"with{type:"json",other:"y"};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
import"b"with{type:"json",other:"x"};export{c}from"d"with{type:"json",other:"y"};
```

## prints {"mode":"copy"}: code

```
import a from 'b' with { type: 'json', other: 'x' }; export { c } from 'd' with { type: 'json', other: 'y' };
```
