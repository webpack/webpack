## tokenizes: tokens

```
name[0,1] .[1,2] name[2,11] =[12,13] name[14,15] ;[15,16] function[17,25] name[26,27] ([27,28] )[28,29] {[30,31] var[32,35] {[36,37] name[38,39] ,[39,40] name[41,42] }[43,44] =[45,46] {[47,48] name[49,50] :[50,51] num[52,53] }[54,55] ;[55,56] return[57,63] name[64,65] ;[65,66] }[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: MemberExpression[0,11]
        object: Identifier[0,1] name="o"
        property: Identifier[2,11] name="__proto__"
      right: Identifier[14,15] name="p"
  body[1]: FunctionDeclaration[17,68]
    id: Identifier[26,27] name="a"
    body: BlockStatement[30,68]
      body[0]: VariableDeclaration[32,56] kind="var"
        declarations: VariableDeclarator[36,55]
          id: ObjectPattern[36,44]
            properties[0]: Property[38,39] shorthand kind="init"
              key: Identifier[38,39] name="x"
              value: Identifier[38,39] name="x"
            properties[1]: Property[41,42] shorthand kind="init"
              key: Identifier[41,42] name="y"
              value: Identifier[41,42] name="y"
          init: ObjectExpression[47,55]
            properties: Property[49,53] kind="init"
              key: Identifier[49,50] name="x"
              value: Literal[52,53] value=1 raw="1"
      body[1]: ReturnStatement[57,66]
        argument: Identifier[64,65] name="x"
```

## prints {"mode":"beautify"}: code

```
o.__proto__ = p;
function a() {
  var { x, y } = { x: 1 };
  return x;
}
```

## prints {"mode":"minify"}: code

```
o.__proto__=p;function a(){var{x,y}={x:1};return x}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
o.__proto__=p;function a(){var{x:o,y:r}={x:1};return o}
```

## prints {"mode":"copy"}: code

```
o.__proto__ = p;
function a() { var { x, y } = { x: 1 }; return x; }

```
