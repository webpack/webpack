## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,16] =[17,18] num[19,20] ,[20,21] name[22,23] ;[23,24] var[25,28] [[29,30] name[30,31] ][31,32] =[33,34] name[35,36] ;[36,37] name[38,41] name[42,43] =[44,45] num[46,47] ;[47,48] name[49,52] name[53,54] =[55,56] num[57,58] ;[58,59] const[60,65] name[66,67] =[68,69] num[70,71] ;[71,72] var[73,76] name[77,78] ;[78,79] comment[80,90|82,88|80,82]/* var[91,94] name[95,96] ;[96,97] name[98,99] ([99,100] name[100,101] ,[101,102] name[103,104] ,[104,105] name[106,107] ,[107,108] name[109,110] ,[110,111] name[112,113] ,[113,114] name[115,116] ,[116,117] name[118,119] ,[119,120] name[121,122] ,[122,123] name[124,125] )[125,126] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: VariableDeclaration[11,24] kind="var"
    declarations[0]: VariableDeclarator[15,20]
      id: Identifier[15,16] name="b"
      init: Literal[19,20] value=2 raw="2"
    declarations[1]: VariableDeclarator[22,23]
      id: Identifier[22,23] name="c"
  body[2]: VariableDeclaration[25,37] kind="var"
    declarations: VariableDeclarator[29,36]
      id: ArrayPattern[29,32]
        elements: Identifier[30,31] name="d"
      init: Identifier[35,36] name="e"
  body[3]: VariableDeclaration[38,48] kind="let"
    declarations: VariableDeclarator[42,47]
      id: Identifier[42,43] name="x"
      init: Literal[46,47] value=1 raw="1"
  body[4]: VariableDeclaration[49,59] kind="let"
    declarations: VariableDeclarator[53,58]
      id: Identifier[53,54] name="y"
      init: Literal[57,58] value=2 raw="2"
  body[5]: VariableDeclaration[60,72] kind="const"
    declarations: VariableDeclarator[66,71]
      id: Identifier[66,67] name="z"
      init: Literal[70,71] value=3 raw="3"
  body[6]: VariableDeclaration[73,79] kind="var"
    declarations: VariableDeclarator[77,78]
      id: Identifier[77,78] name="w"
  body[7]: VariableDeclaration[91,97] kind="var"
    declarations: VariableDeclarator[95,96]
      id: Identifier[95,96] name="q"
  body[8]: ExpressionStatement[98,126]
    expression: CallExpression[98,126]
      callee: Identifier[98,99] name="f"
      arguments[0]: Identifier[100,101] name="a"
      arguments[1]: Identifier[103,104] name="b"
      arguments[2]: Identifier[106,107] name="c"
      arguments[3]: Identifier[109,110] name="d"
      arguments[4]: Identifier[112,113] name="x"
      arguments[5]: Identifier[115,116] name="y"
      arguments[6]: Identifier[118,119] name="z"
      arguments[7]: Identifier[121,122] name="w"
      arguments[8]: Identifier[124,125] name="q"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
var b = 2, c;
var [d] = e;
let x = 1;
let y = 2;
const z = 3;
var w;
var q;
f(a, b, c, d, x, y, z, w, q);
```

## prints {"mode":"minify"}: code

```
var a=1;var b=2,c;var[d]=e;let x=1;let y=2;const z=3;var w;var q;f(a,b,c,d,x,y,z,w,q);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":{"regexp":"note"}}}: code

```
var a=1,b=2,c,[d]=e;let x=1,y=2;const z=3;var w;/* note */var q;f(a,b,c,d,x,y,3,w,q);
```

## prints {"mode":"copy"}: code

```
var a = 1; var b = 2, c; var [d] = e; let x = 1; let y = 2; const z = 3; var w; /* note */ var q; f(a, b, c, d, x, y, z, w, q)
```
