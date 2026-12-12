## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] if[7,9] ([9,10] num[10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] num[19,20] ;[20,21] name[21,22] ([22,23] name[23,24] )[24,25] }[25,26] else[26,30] {[30,31] var[31,34] name[35,36] }[36,37] for[37,40] ([40,41] ;[41,42] ;[42,43] )[43,44] if[44,46] ([46,47] num[47,48] )[48,49] {[49,50] name[50,53] name[54,55] =[55,56] name[56,57] ([57,58] )[58,59] ;[59,60] name[60,61] ([61,62] name[62,63] ,[63,64] name[64,65] )[65,66] }[66,67] else[67,71] {[71,72] var[72,75] name[76,77] }[77,78] for[78,81] ([81,82] ;[82,83] ;[83,84] )[84,85] if[85,87] ([87,88] num[88,89] )[89,90] {[90,91] }[91,92] else[92,96] {[96,97] var[97,100] name[101,102] }[102,103] for[103,106] ([106,107] ;[107,108] ;[108,109] )[109,110] if[110,112] ([112,113] num[113,114] )[114,115] name[115,116] ([116,117] )[117,118] ;[118,119] else[119,123] {[123,124] var[124,127] name[128,129] }[129,130] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: ForStatement[0,37]
    body: IfStatement[7,37]
      test: Literal[10,11] value=1 raw="1"
      consequent: BlockStatement[12,26]
        body[0]: VariableDeclaration[13,21] kind="var"
          declarations: VariableDeclarator[17,20]
            id: Identifier[17,18] name="x"
            init: Literal[19,20] value=1 raw="1"
        body[1]: ExpressionStatement[21,25]
          expression: CallExpression[21,25]
            callee: Identifier[21,22] name="y"
            arguments: Identifier[23,24] name="x"
      alternate: BlockStatement[30,37]
        body: VariableDeclaration[31,36] kind="var"
          declarations: VariableDeclarator[35,36]
            id: Identifier[35,36] name="z"
  body[1]: ForStatement[37,78]
    body: IfStatement[44,78]
      test: Literal[47,48] value=1 raw="1"
      consequent: BlockStatement[49,67]
        body[0]: VariableDeclaration[50,60] kind="let"
          declarations: VariableDeclarator[54,59]
            id: Identifier[54,55] name="q"
            init: CallExpression[56,59]
              callee: Identifier[56,57] name="f"
        body[1]: ExpressionStatement[60,66]
          expression: CallExpression[60,66]
            callee: Identifier[60,61] name="y"
            arguments[0]: Identifier[62,63] name="q"
            arguments[1]: Identifier[64,65] name="q"
      alternate: BlockStatement[71,78]
        body: VariableDeclaration[72,77] kind="var"
          declarations: VariableDeclarator[76,77]
            id: Identifier[76,77] name="w"
  body[2]: ForStatement[78,103]
    body: IfStatement[85,103]
      test: Literal[88,89] value=1 raw="1"
      consequent: BlockStatement[90,92]
      alternate: BlockStatement[96,103]
        body: VariableDeclaration[97,102] kind="var"
          declarations: VariableDeclarator[101,102]
            id: Identifier[101,102] name="u"
  body[3]: ForStatement[103,130]
    body: IfStatement[110,130]
      test: Literal[113,114] value=1 raw="1"
      consequent: ExpressionStatement[115,119]
        expression: CallExpression[115,118]
          callee: Identifier[115,116] name="a"
      alternate: BlockStatement[123,130]
        body: VariableDeclaration[124,129] kind="var"
          declarations: VariableDeclarator[128,129]
            id: Identifier[128,129] name="t"
```

## prints {"mode":"beautify"}: code

```
for (;;) if (1) {
  var x = 1;
  y(x);
} else {
  var z;
}
for (;;) if (1) {
  let q = f();
  y(q, q);
} else {
  var w;
}
for (;;) if (1) {} else {
  var u;
}
for (;;) if (1) a(); else {
  var t;
}
```

## prints {"mode":"minify"}: code

```
for(;;)if(1){var x=1;y(x)}else{var z}for(;;)if(1){let q=f();y(q,q)}else{var w}for(;;)if(1){}else{var u}for(;;)if(1)a();else{var t}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;;){var x=1;y(x);var z}for(;;){{let e=f();y(e,e)}var w}for(;;){var u}for(;;){a();var t}
```

## prints {"mode":"copy"}: code

```
for(;;)if(1){var x=1;y(x)}else{var z}for(;;)if(1){let q=f();y(q,q)}else{var w}for(;;)if(1){}else{var u}for(;;)if(1)a();else{var t}
```
