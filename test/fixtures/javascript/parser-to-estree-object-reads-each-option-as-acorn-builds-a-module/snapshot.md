## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="b" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" }[38,39] ;[39,40] name[42,45] name[46,47] =[48,49] `[50,51] template[51,53] ${[53,55] name[55,56] }[56,57] template[57,57] `[57,58] ;[58,59] name[60,61] ?.[61,63] name[63,64] ([64,65] )[65,66] ;[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: ImportDeclaration[0,40]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="b" raw="\"b\""
    attributes: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="\"json\""
  body[1]: VariableDeclaration[42,59] kind="let"
    declarations: VariableDeclarator[46,58]
      id: Identifier[46,47] name="c"
      init: TemplateLiteral[50,58]
        quasis[0]: TemplateElement[51,53] value={"raw":"d\n","cooked":"d\n"}
        quasis[1]: TemplateElement[57,57] value={"raw":"","cooked":""} tail
        expressions: Identifier[55,56] name="a"
  body[2]: ExpressionStatement[60,67]
    expression: ChainExpression[60,66]
      expression: CallExpression[60,66]
        callee: MemberExpression[60,64] optional
          object: Identifier[60,61] name="e"
          property: Identifier[63,64] name="f"
```

## prints {"mode":"beautify"}: code

```
import a from "b"with{ type: "json" };
let c = `d\n${a}`;
e?.f();
```

## prints {"mode":"minify"}: code

```
import a from"b"with{type:"json"};let c=`d\n${a}`;e?.f();
```

## prints {"mode":"copy"}: code

```
"import a from \"b\" with { type: \"json\" };\r\nlet c = `d\n${a}`; e?.f();"
```
