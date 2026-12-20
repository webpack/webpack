## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,16] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] return[23,29] name[30,31] ?.[31,33] name[33,34] }[34,35] function[35,43] name[44,45] ([45,46] name[46,47] )[47,48] {[48,49] name[49,52] name[53,54] =[54,55] name[55,56] ([56,57] )[57,58] ;[58,59] return[59,65] name[66,67] ?.[67,69] [[69,70] name[70,71] ][71,72] }[72,73] function[73,81] name[82,83] ([83,84] )[84,85] {[85,86] name[86,89] name[90,91] =[91,92] name[92,93] ([93,94] )[94,95] ;[95,96] return[96,102] name[103,104] .[104,105] name[105,106] ?.[106,108] ([108,109] name[109,110] )[110,111] }[111,112] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,35]
      body[0]: VariableDeclaration[13,23] kind="let"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="a"
          init: CallExpression[19,22]
            callee: Identifier[19,20] name="g"
      body[1]: ReturnStatement[23,34]
        argument: ChainExpression[30,34]
          expression: MemberExpression[30,34] optional
            object: Identifier[30,31] name="a"
            property: Identifier[33,34] name="b"
  body[1]: FunctionDeclaration[35,73]
    id: Identifier[44,45] name="h"
    params: Identifier[46,47] name="b"
    body: BlockStatement[48,73]
      body[0]: VariableDeclaration[49,59] kind="let"
        declarations: VariableDeclarator[53,58]
          id: Identifier[53,54] name="a"
          init: CallExpression[55,58]
            callee: Identifier[55,56] name="g"
      body[1]: ReturnStatement[59,72]
        argument: ChainExpression[66,72]
          expression: MemberExpression[66,72] computed optional
            object: Identifier[66,67] name="b"
            property: Identifier[70,71] name="a"
  body[2]: FunctionDeclaration[73,112]
    id: Identifier[82,83] name="k"
    body: BlockStatement[85,112]
      body[0]: VariableDeclaration[86,96] kind="let"
        declarations: VariableDeclarator[90,95]
          id: Identifier[90,91] name="a"
          init: CallExpression[92,95]
            callee: Identifier[92,93] name="g"
      body[1]: ReturnStatement[96,111]
        argument: ChainExpression[103,111]
          expression: CallExpression[103,111] optional
            callee: MemberExpression[103,106]
              object: Identifier[103,104] name="a"
              property: Identifier[105,106] name="c"
            arguments: Identifier[109,110] name="d"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let a = g();
  return a?.b;
}
function h(b) {
  let a = g();
  return b?.[a];
}
function k() {
  let a = g();
  return a.c?.(d);
}
```

## prints {"mode":"minify"}: code

```
function f(){let a=g();return a?.b}function h(b){let a=g();return b?.[a]}function k(){let a=g();return a.c?.(d)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return g()?.b}function h(n){let t=g();return n?.[t]}function k(){return g().c?.(d)}
```

## prints {"mode":"copy"}: code

```
function f(){let a=g();return a?.b}function h(b){let a=g();return b?.[a]}function k(){let a=g();return a.c?.(d)}
```
