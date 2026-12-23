## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="y" ;[17,18] name[19,24] :[24,25] for[26,29] ([30,31] const[31,36] name[37,38] name[39,41] name[42,43] )[43,44] name[45,46] ?.[46,48] [[48,49] name[49,50] ][50,51] ;[51,52] function[53,61] name[62,63] ([63,64] name[64,65] ,[65,66] name[67,68] =[69,70] num[71,72] )[72,73] {[74,75] return[76,82] `[83,84] template[84,85] ${[85,87] name[87,88] }[88,89] template[89,89] `[89,90] ;[90,91] }[92,93] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="y" raw="\"y\""
  body[1]: LabeledStatement[19,52]
    label: Identifier[19,24] name="label"
    body: ForOfStatement[26,52]
      left: VariableDeclaration[31,38] kind="const"
        declarations: VariableDeclarator[37,38]
          id: Identifier[37,38] name="k"
      right: Identifier[42,43] name="o"
      body: ExpressionStatement[45,52]
        expression: ChainExpression[45,51]
          expression: MemberExpression[45,51] computed optional
            object: Identifier[45,46] name="a"
            property: Identifier[49,50] name="k"
  body[2]: FunctionDeclaration[53,93]
    id: Identifier[62,63] name="f"
    params[0]: Identifier[64,65] name="z"
    params[1]: AssignmentPattern[67,72]
      left: Identifier[67,68] name="y"
      right: Literal[71,72] value=1 raw="1"
    body: BlockStatement[74,93]
      body: ReturnStatement[76,91]
        argument: TemplateLiteral[83,90]
          quasis[0]: TemplateElement[84,85] value={"raw":"t","cooked":"t"}
          quasis[1]: TemplateElement[89,89] value={"raw":"","cooked":""} tail
          expressions: Identifier[87,88] name="z"
```

## prints {"mode":"beautify"}: code

```
import x from "y";
label: for (const k of o) a?.[k];
function f(z, y = 1) {
  return `t${z}`;
}
```

## prints {"mode":"minify"}: code

```
import x from"y";label:for(const k of o)a?.[k];function f(z,y=1){return`t${z}`}
```

## prints {"mode":"copy"}: code

```
import x from "y";
label: for (const k of o) a?.[k]; function f(z, y = 1) { return `t${z}`; }
```

## prints {"state":"run","visit":{"fixture":"readings"}}: visits

```
program: [null,3,"LabeledStatement",0,"module"]
children: ["ImportDeclaration","LabeledStatement","FunctionDeclaration"]
import: ["y",1]
without the part: [null,-1,-1]
member: [true,true,"ChainExpression"]
within a loop, a function: [true,false]
function: [[53,93],53,93,[3,0,3,40],"f"]
without a name or value: ["",""]
params z, w: ["Identifier",0]
source between: ["function"]
state: ["run"]
state: ["run"]
```
