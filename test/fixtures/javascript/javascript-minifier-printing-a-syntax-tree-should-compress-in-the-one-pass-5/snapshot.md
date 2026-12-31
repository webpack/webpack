## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="b" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" }[38,39] ;[39,40] name[41,42] ([42,43] )[43,44] ;[44,45] name[46,47] =[48,49] string[50,56|51,55]="json" end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: ImportDeclaration[0,40]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="b" raw="'b'"
    attributes: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="'json'"
  body[1]: ExpressionStatement[41,45]
    expression: CallExpression[41,44]
      callee: Identifier[41,42] name="a"
  body[2]: ExpressionStatement[46,56]
    expression: AssignmentExpression[46,56] operator="="
      left: Identifier[46,47] name="x"
      right: Literal[50,56] value="json" raw="'json'"
```

## prints {"mode":"beautify"}: code

```
import a from "b" with { type: "json" };
a();
x = "json";
```

## prints {"mode":"minify"}: code

```
import a from"b"with{type:"json"};a();x="json";
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"sourceType":"module","ecma":2020}: code

```
import o from"b"with{type:"json"};o(),x="json";
```

## prints {"mode":"copy"}: code

```
import a from 'b' with { type: 'json' }; a(); x = 'json'
```
