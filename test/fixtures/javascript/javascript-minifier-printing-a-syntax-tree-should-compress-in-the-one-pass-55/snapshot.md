## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[15,18] {[19,20] name[21,22] }[23,24] =[25,26] name[27,28] ,[28,29] [[30,31] name[31,32] ,[32,33] ,[34,35] name[36,37] ][37,38] =[39,40] name[41,42] ;[42,43] name[44,45] =[46,47] num[48,49] ;[49,50] return[51,57] name[58,59] +/-[60,61] name[62,63] +/-[64,65] name[66,67] }[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: FunctionDeclaration[0,69]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,69]
      body[0]: VariableDeclaration[15,43] kind="let"
        declarations[0]: VariableDeclarator[19,28]
          id: ObjectPattern[19,24]
            properties: Property[21,22] shorthand kind="init"
              key: Identifier[21,22] name="a"
              value: Identifier[21,22] name="a"
          init: Identifier[27,28] name="o"
        declarations[1]: VariableDeclarator[30,42]
          id: ArrayPattern[30,38]
            elements[0]: Identifier[31,32] name="b"
            elements[1]: null
            elements[2]: Identifier[36,37] name="c"
          init: Identifier[41,42] name="o"
      body[1]: ExpressionStatement[44,50]
        expression: AssignmentExpression[44,49] operator="="
          left: Identifier[44,45] name="a"
          right: Literal[48,49] value=1 raw="1"
      body[2]: ReturnStatement[51,67]
        argument: BinaryExpression[58,67] operator="+"
          left: BinaryExpression[58,63] operator="+"
            left: Identifier[58,59] name="a"
            right: Identifier[62,63] name="b"
          right: Identifier[66,67] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  let { a } = o, [b, , c] = o;
  a = 1;
  return a + b + c;
}
```

## prints {"mode":"minify"}: code

```
function f(o){let{a}=o,[b,,c]=o;a=1;return a+b+c}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o){let{a:t}=o,[n,,a]=o;return(t=1)+n+a}
```

## prints {"mode":"copy"}: code

```
function f(o){ let { a } = o, [b, , c] = o; a = 1; return a + b + c }
```
