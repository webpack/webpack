## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] const[15,20] [[21,22] ,[22,23] name[24,25] ][25,26] =[27,28] name[29,30] ,[30,31] {[32,33] name[34,35] }[36,37] =[38,39] name[40,41] ;[41,42] const[43,48] [[49,50] name[50,51] ][51,52] =[53,54] name[55,56] ;[56,57] name[58,59] =[60,61] num[62,63] ;[63,64] return[65,71] name[72,73] +/-[74,75] name[76,77] +/-[78,79] name[80,81] }[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: FunctionDeclaration[0,83]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,83]
      body[0]: VariableDeclaration[15,42] kind="const"
        declarations[0]: VariableDeclarator[21,30]
          id: ArrayPattern[21,26]
            elements[0]: null
            elements[1]: Identifier[24,25] name="a"
          init: Identifier[29,30] name="o"
        declarations[1]: VariableDeclarator[32,41]
          id: ObjectPattern[32,37]
            properties: Property[34,35] shorthand kind="init"
              key: Identifier[34,35] name="b"
              value: Identifier[34,35] name="b"
          init: Identifier[40,41] name="o"
      body[1]: VariableDeclaration[43,57] kind="const"
        declarations: VariableDeclarator[49,56]
          id: ArrayPattern[49,52]
            elements: Identifier[50,51] name="c"
          init: Identifier[55,56] name="o"
      body[2]: ExpressionStatement[58,64]
        expression: AssignmentExpression[58,63] operator="="
          left: Identifier[58,59] name="c"
          right: Literal[62,63] value=1 raw="1"
      body[3]: ReturnStatement[65,81]
        argument: BinaryExpression[72,81] operator="+"
          left: BinaryExpression[72,77] operator="+"
            left: Identifier[72,73] name="a"
            right: Identifier[76,77] name="b"
          right: Identifier[80,81] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  const [, a] = o, { b } = o;
  const [c] = o;
  c = 1;
  return a + b + c;
}
```

## prints {"mode":"minify"}: code

```
function f(o){const[,a]=o,{b}=o;const[c]=o;c=1;return a+b+c}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o){const[,c]=o,{b:n}=o,[t]=o;return t=1,c+n+t}
```

## prints {"mode":"copy"}: code

```
function f(o){ const [, a] = o, { b } = o; const [c] = o; c = 1; return a + b + c }
```
