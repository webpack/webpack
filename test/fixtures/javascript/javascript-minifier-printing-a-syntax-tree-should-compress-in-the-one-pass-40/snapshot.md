## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] const[15,20] name[21,22] =[23,24] name[25,26] ;[26,27] const[28,33] name[34,35] =[36,37] name[38,39] ;[39,40] return[41,47] name[48,49] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="q"
    body: BlockStatement[13,51]
      body[0]: VariableDeclaration[15,27] kind="const"
        declarations: VariableDeclarator[21,26]
          id: Identifier[21,22] name="a"
          init: Identifier[25,26] name="b"
      body[1]: VariableDeclaration[28,40] kind="const"
        declarations: VariableDeclarator[34,39]
          id: Identifier[34,35] name="b"
          init: Identifier[38,39] name="a"
      body[2]: ReturnStatement[41,49]
        argument: Identifier[48,49] name="a"
```

## prints {"mode":"beautify"}: code

```
function q() {
  const a = b;
  const b = a;
  return a;
}
```

## prints {"mode":"minify"}: code

```
function q(){const a=b;const b=a;return a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function q(){let n=t,t=n;return n}
```

## prints {"mode":"copy"}: code

```
function q() { const a = b; const b = a; return a }
```
