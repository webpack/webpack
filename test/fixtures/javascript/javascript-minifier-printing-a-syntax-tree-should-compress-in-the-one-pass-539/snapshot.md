## tokenizes: tokens

```
if[0,2] ([2,3] name[3,6] )[6,7] {[7,8] name[8,11] }[11,12] else[12,16] if[17,19] ([19,20] false[20,25] )[25,26] {[26,27] name[27,30] }[30,31] ;[31,32] if[32,34] ([34,35] name[35,38] )[38,39] {[39,40] name[40,43] }[43,44] else[44,48] if[49,51] ([51,52] false[52,57] )[57,58] {[58,59] name[59,62] }[62,63] else[63,67] {[67,68] name[68,71] }[71,72] ;[72,73] if[73,75] ([75,76] name[76,79] )[79,80] {[80,81] name[81,84] }[84,85] else[85,89] if[90,92] ([92,93] true[93,97] )[97,98] {[98,99] name[99,102] }[102,103] else[103,107] if[108,110] ([110,111] false[111,116] )[116,117] {[117,118] name[118,121] }[121,122] ;[122,123] if[123,125] ([125,126] name[126,127] )[127,128] name[128,129] ([129,130] )[130,131] ;[131,132] else[132,136] if[137,139] ([139,140] num[140,141] )[141,142] {[142,143] var[143,146] name[147,148] =[148,149] num[149,150] }[150,151] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: IfStatement[0,31]
    test: Identifier[3,6] name="xxx"
    consequent: BlockStatement[7,12]
      body: ExpressionStatement[8,11]
        expression: Identifier[8,11] name="foo"
    alternate: IfStatement[17,31]
      test: Literal[20,25] value=false raw="false"
      consequent: BlockStatement[26,31]
        body: ExpressionStatement[27,30]
          expression: Identifier[27,30] name="bar"
  body[1]: EmptyStatement[31,32]
  body[2]: IfStatement[32,72]
    test: Identifier[35,38] name="xxx"
    consequent: BlockStatement[39,44]
      body: ExpressionStatement[40,43]
        expression: Identifier[40,43] name="foo"
    alternate: IfStatement[49,72]
      test: Literal[52,57] value=false raw="false"
      consequent: BlockStatement[58,63]
        body: ExpressionStatement[59,62]
          expression: Identifier[59,62] name="bar"
      alternate: BlockStatement[67,72]
        body: ExpressionStatement[68,71]
          expression: Identifier[68,71] name="baz"
  body[3]: EmptyStatement[72,73]
  body[4]: IfStatement[73,122]
    test: Identifier[76,79] name="xxx"
    consequent: BlockStatement[80,85]
      body: ExpressionStatement[81,84]
        expression: Identifier[81,84] name="foo"
    alternate: IfStatement[90,122]
      test: Literal[93,97] value=true raw="true"
      consequent: BlockStatement[98,103]
        body: ExpressionStatement[99,102]
          expression: Identifier[99,102] name="bar"
      alternate: IfStatement[108,122]
        test: Literal[111,116] value=false raw="false"
        consequent: BlockStatement[117,122]
          body: ExpressionStatement[118,121]
            expression: Identifier[118,121] name="baz"
  body[5]: EmptyStatement[122,123]
  body[6]: IfStatement[123,151]
    test: Identifier[126,127] name="x"
    consequent: ExpressionStatement[128,132]
      expression: CallExpression[128,131]
        callee: Identifier[128,129] name="a"
    alternate: IfStatement[137,151]
      test: Literal[140,141] value=0 raw="0"
      consequent: BlockStatement[142,151]
        body: VariableDeclaration[143,150] kind="var"
          declarations: VariableDeclarator[147,150]
            id: Identifier[147,148] name="q"
            init: Literal[149,150] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
if (xxx) {
  foo;
} else if (false) {
  bar;
}
if (xxx) {
  foo;
} else if (false) {
  bar;
} else {
  baz;
}
if (xxx) {
  foo;
} else if (true) {
  bar;
} else if (false) {
  baz;
}
if (x) a(); else if (0) {
  var q = 1;
}
```

## prints {"mode":"minify"}: code

```
if(xxx){foo}else if(false){bar}if(xxx){foo}else if(false){bar}else{baz}if(xxx){foo}else if(true){bar}else if(false){baz}if(x)a();else if(0){var q=1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(xxx)foo;xxx?foo:baz,xxx?foo:bar;if(x)a();else var q;
```

## prints {"mode":"copy"}: code

```
if(xxx){foo}else if(false){bar};if(xxx){foo}else if(false){bar}else{baz};if(xxx){foo}else if(true){bar}else if(false){baz};if(x)a();else if(0){var q=1}
```
