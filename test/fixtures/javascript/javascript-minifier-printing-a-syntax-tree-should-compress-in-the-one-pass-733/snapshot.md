## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,18] =[19,20] num[21,22] ;[22,23] function[24,32] name[33,34] ([34,35] )[35,36] {[37,38] var[39,42] {[43,44] name[45,46] ,[46,47] name[48,49] }[50,51] =[52,53] {[54,55] name[56,57] :[57,58] num[59,60] }[61,62] ;[62,63] return[64,70] name[71,72] ;[72,73] }[74,75] function[76,84] name[85,86] ([86,87] )[87,88] {[89,90] var[91,94] {[95,96] name[97,98] ,[98,99] name[100,101] }[102,103] =[104,105] {[106,107] name[108,109] :[109,110] num[111,112] }[113,114] ;[114,115] return[116,122] name[123,124] ;[124,125] }[126,127] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: MemberExpression[0,18]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,18] name="y"
      right: Literal[21,22] value=1 raw="1"
  body[1]: FunctionDeclaration[24,75]
    id: Identifier[33,34] name="a"
    body: BlockStatement[37,75]
      body[0]: VariableDeclaration[39,63] kind="var"
        declarations: VariableDeclarator[43,62]
          id: ObjectPattern[43,51]
            properties[0]: Property[45,46] shorthand kind="init"
              key: Identifier[45,46] name="x"
              value: Identifier[45,46] name="x"
            properties[1]: Property[48,49] shorthand kind="init"
              key: Identifier[48,49] name="y"
              value: Identifier[48,49] name="y"
          init: ObjectExpression[54,62]
            properties: Property[56,60] kind="init"
              key: Identifier[56,57] name="x"
              value: Literal[59,60] value=1 raw="1"
      body[1]: ReturnStatement[64,73]
        argument: Identifier[71,72] name="x"
  body[2]: FunctionDeclaration[76,127]
    id: Identifier[85,86] name="b"
    body: BlockStatement[89,127]
      body[0]: VariableDeclaration[91,115] kind="var"
        declarations: VariableDeclarator[95,114]
          id: ObjectPattern[95,103]
            properties[0]: Property[97,98] shorthand kind="init"
              key: Identifier[97,98] name="x"
              value: Identifier[97,98] name="x"
            properties[1]: Property[100,101] shorthand kind="init"
              key: Identifier[100,101] name="z"
              value: Identifier[100,101] name="z"
          init: ObjectExpression[106,114]
            properties: Property[108,112] kind="init"
              key: Identifier[108,109] name="x"
              value: Literal[111,112] value=1 raw="1"
      body[1]: ReturnStatement[116,125]
        argument: Identifier[123,124] name="x"
```

## prints {"mode":"beautify"}: code

```
Object.prototype.y = 1;
function a() {
  var { x, y } = { x: 1 };
  return x;
}
function b() {
  var { x, z } = { x: 1 };
  return x;
}
```

## prints {"mode":"minify"}: code

```
Object.prototype.y=1;function a(){var{x,y}={x:1};return x}function b(){var{x,z}={x:1};return x}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
Object.prototype.y=1;function a(){var{x:r,y:t}={x:1};return r}function b(){var{x:r}={x:1};return r}
```

## prints {"mode":"copy"}: code

```
Object.prototype.y = 1;
function a() { var { x, y } = { x: 1 }; return x; }
function b() { var { x, z } = { x: 1 }; return x; }

```
