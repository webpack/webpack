## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] const[15,20] [[21,22] name[22,28] ,[28,29] name[30,34] ][34,35] =[36,37] name[38,39] ([39,40] )[40,41] ;[41,42] return[43,49] name[50,54] ;[54,55] }[56,57] function[58,66] name[67,68] ([68,69] )[69,70] {[71,72] const[73,78] [[79,80] name[80,86] ,[86,87] name[88,92] ][92,93] =[94,95] [[96,97] num[97,98] ,[98,99] name[100,101] ([101,102] )[102,103] ][103,104] ;[104,105] return[106,112] name[113,117] ;[117,118] }[119,120] function[121,129] name[130,131] ([131,132] )[132,133] {[134,135] const[136,141] [[142,143] name[143,149] ,[149,150] ,[151,152] name[153,157] ][157,158] =[159,160] [[161,162] num[162,163] ,[163,164] num[165,166] ,[166,167] num[168,169] ][169,170] ;[170,171] return[172,178] name[179,183] ;[183,184] }[185,186] end=187
```

## parses: tree

```
Program[0,187] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,57]
      body[0]: VariableDeclaration[15,42] kind="const"
        declarations: VariableDeclarator[21,41]
          id: ArrayPattern[21,35]
            elements[0]: Identifier[22,28] name="unused"
            elements[1]: Identifier[30,34] name="used"
          init: CallExpression[38,41]
            callee: Identifier[38,39] name="g"
      body[1]: ReturnStatement[43,55]
        argument: Identifier[50,54] name="used"
  body[1]: FunctionDeclaration[58,120]
    id: Identifier[67,68] name="b"
    body: BlockStatement[71,120]
      body[0]: VariableDeclaration[73,105] kind="const"
        declarations: VariableDeclarator[79,104]
          id: ArrayPattern[79,93]
            elements[0]: Identifier[80,86] name="unused"
            elements[1]: Identifier[88,92] name="used"
          init: ArrayExpression[96,104]
            elements[0]: Literal[97,98] value=1 raw="1"
            elements[1]: CallExpression[100,103]
              callee: Identifier[100,101] name="f"
      body[1]: ReturnStatement[106,118]
        argument: Identifier[113,117] name="used"
  body[2]: FunctionDeclaration[121,186]
    id: Identifier[130,131] name="c"
    body: BlockStatement[134,186]
      body[0]: VariableDeclaration[136,171] kind="const"
        declarations: VariableDeclarator[142,170]
          id: ArrayPattern[142,158]
            elements[0]: Identifier[143,149] name="unused"
            elements[1]: null
            elements[2]: Identifier[153,157] name="used"
          init: ArrayExpression[161,170]
            elements[0]: Literal[162,163] value=1 raw="1"
            elements[1]: Literal[165,166] value=2 raw="2"
            elements[2]: Literal[168,169] value=3 raw="3"
      body[1]: ReturnStatement[172,184]
        argument: Identifier[179,183] name="used"
```

## prints {"mode":"beautify"}: code

```
function a() {
  const [unused, used] = g();
  return used;
}
function b() {
  const [unused, used] = [1, f()];
  return used;
}
function c() {
  const [unused, , used] = [1, 2, 3];
  return used;
}
```

## prints {"mode":"minify"}: code

```
function a(){const[unused,used]=g();return used}function b(){const[unused,used]=[1,f()];return used}function c(){const[unused,,used]=[1,2,3];return used}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(){let[u,n]=g();return n}function b(){let[,n]=[1,f()];return n}function c(){let[,,n]=[1,2,3];return n}
```

## prints {"mode":"copy"}: code

```
function a() { const [unused, used] = g(); return used; }
function b() { const [unused, used] = [1, f()]; return used; }
function c() { const [unused, , used] = [1, 2, 3]; return used; }

```
