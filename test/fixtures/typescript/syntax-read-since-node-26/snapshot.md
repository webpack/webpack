## blanks: code

```
export {               } from "a";
;                         
                      
declare
function f() {}

```

## writes TypeScript's nodes: tree

```
Program[0,109] sourceType="module"
  body[0]: ExportNamedDeclaration[0,34] exportKind="value"
    specifiers: ExportSpecifier[9,22] exportKind="type"
      local: Literal[14,17] value="a" raw="\"a\""
      exported: Identifier[21,22] name="b"
    source: Literal[30,33] value="a" raw="\"a\""
  body[1]: ImportDeclaration[35,84] importKind="type"
    specifiers: ImportSpecifier[49,50] importKind="value"
      imported: Identifier[49,50] name="Q"
      local: Identifier[49,50] name="Q"
    source: Literal[58,61] value="a" raw="\"a\""
    attributes: ImportAttribute[69,81]
      key: Identifier[69,73] name="type"
      value: Literal[75,81] value="json" raw="\"json\""
  body[2]: ExpressionStatement[85,92]
    expression: Identifier[85,92] name="declare"
  body[3]: FunctionDeclaration[93,108]
    id: Identifier[102,103] name="f"
    body: BlockStatement[106,108]
```

## tokenizes: tokens

```
export[0,6] {[7,8] }[23,24] name[25,29] string[30,33|31,32]="a" ;[33,34] ;[35,36] name[85,92] function[93,101] name[102,103] ([103,104] )[104,105] {[106,107] }[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: ExportNamedDeclaration[0,34]
    source: Literal[30,33] value="a" raw="\"a\""
  body[1]: ExpressionStatement[85,92]
    expression: Identifier[85,92] name="declare"
  body[2]: FunctionDeclaration[93,108]
    id: Identifier[102,103] name="f"
    body: BlockStatement[106,108]
```

## prints {"mode":"beautify"}: code

```
export {} from "a";

declare;
function f() {}
```

## prints {"mode":"minify"}: code

```
export{}from"a";declare;function f(){}
```

## prints {"mode":"copy"}: code

```
export {               } from "a";
;                         
                      
declare
function f() {}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
export { type "a" as b } from "a";
import type { Q } from "a" with { type: "json" };
declare;
function f() {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
export{type"a"as b}from"a";import type{Q}from"a"with{type:"json"};declare;function f(){}
```
