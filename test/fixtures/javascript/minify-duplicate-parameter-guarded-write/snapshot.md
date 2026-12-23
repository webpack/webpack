## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] string[12,22|13,21]="original" ;[22,23] function[24,32] name[33,39] ([39,40] name[40,45] ,[45,46] name[47,52] )[52,53] {[54,55] name[57,62] &&[63,65] ([66,67] name[67,72] =[73,74] string[75,84|76,83]="updated" )[84,85] ;[85,86] }[87,88] name[89,95] ([95,96] num[96,97] )[97,98] ;[98,99] name[100,107] .[107,108] name[108,111] ([111,112] name[112,117] )[117,118] ;[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="script"
  body[0]: VariableDeclaration[0,23] kind="var"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,9] name="label"
      init: Literal[12,22] value="original" raw="\"original\""
  body[1]: FunctionDeclaration[24,88]
    id: Identifier[33,39] name="update"
    params[0]: Identifier[40,45] name="value"
    params[1]: Identifier[47,52] name="value"
    body: BlockStatement[54,88]
      body: ExpressionStatement[57,86]
        expression: LogicalExpression[57,85] operator="&&"
          left: Identifier[57,62] name="value"
          right: AssignmentExpression[67,84] operator="="
            left: Identifier[67,72] name="label"
            right: Literal[75,84] value="updated" raw="\"updated\""
  body[2]: ExpressionStatement[89,99]
    expression: CallExpression[89,98]
      callee: Identifier[89,95] name="update"
      arguments: Literal[96,97] value=1 raw="1"
  body[3]: ExpressionStatement[100,119]
    expression: CallExpression[100,118]
      callee: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
      arguments: Identifier[112,117] name="label"
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (2:23)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("original");
```
