## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,9] colon[9,10] ident[10,11] semicolon[11,12] whitespace[12,13] right-curly-bracket[13,14] whitespace[14,16] at-keyword[16,22|17,22] whitespace[22,23] ident[23,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,34] ident[34,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,46] ident[46,47] colon[47,48] ident[48,49] semicolon[49,50] whitespace[50,55] right-curly-bracket[55,56] whitespace[56,62] comment[62,75|64,73|62,64]/* whitespace[75,81] at-keyword[81,86|82,86] whitespace[86,87] left-curly-bracket[87,88] whitespace[88,97] ident[97,98] colon[98,99] whitespace[99,100] ident[100,101] semicolon[101,102] whitespace[102,107] right-curly-bracket[107,108] whitespace[108,114] ident[114,115] whitespace[115,116] left-curly-bracket[116,117] whitespace[117,126] ident[126,127] colon[127,128] ident[128,129] semicolon[129,130] whitespace[130,135] right-curly-bracket[135,136] whitespace[136,137] right-curly-bracket[137,138] whitespace[138,140] ident[140,141] whitespace[141,142] left-curly-bracket[142,143] whitespace[143,148] ident[148,149] colon[149,150] ident[150,151] semicolon[151,152] whitespace[152,153] right-curly-bracket[153,154] end=154
```

## parses: tree

```
Stylesheet[0,154]
  rules[0]: QualifiedRule[0,14] block[2,14]
    prelude[0]: Ident[0,1] value="x"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[8,11] name="p" name[8,9] value[10,11]
      value: Ident[10,11] value="v"
  rules[1]: AtRule[16,138] name="media" name[17,22] block[28,138]
    prelude[0]: Whitespace[22,23] value=" "
    prelude[1]: Ident[23,27] value="test"
    prelude[2]: Whitespace[27,28] value=" "
    rules[0]: QualifiedRule[34,56] block[36,56]
      prelude[0]: Ident[34,35] value="a"
      prelude[1]: Whitespace[35,36] value=" "
      declarations: Declaration[46,49] name="p" name[46,47] value[48,49]
        value: Ident[48,49] value="v"
    rules[1]: AtRule[81,108] name="page" name[82,86] block[87,108]
      prelude: Whitespace[86,87] value=" "
      declarations: Declaration[97,101] name="p" name[97,98] value[100,101]
        value: Ident[100,101] value="v"
    rules[2]: QualifiedRule[114,136] block[116,136]
      prelude[0]: Ident[114,115] value="b"
      prelude[1]: Whitespace[115,116] value=" "
      declarations: Declaration[126,129] name="p" name[126,127] value[128,129]
        value: Ident[128,129] value="v"
  rules[2]: QualifiedRule[140,154] block[142,154]
    prelude[0]: Ident[140,141] value="y"
    prelude[1]: Whitespace[141,142] value=" "
    declarations: Declaration[148,151] name="p" name[148,149] value[150,151]
      value: Ident[150,151] value="v"
```

## prints {"mode":"beautify"}: code

```
x {
  p: v;
}

@media test {
  a {
    p: v;
  }

  /* comment */

  @page {
    p: v;
  }

  b {
    p: v;
  }
}

y {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
x{p:v}@media test{a{p:v}@page{p:v}b{p:v}}y{p:v}
```

## prints {"mode":"copy"}: code

```
x {
    p:v;
}

@media test {
    a {
        p:v;
    }

    /* comment */

    @page {
        p: v;
    }

    b {
        p:v;
    }
}

y {
    p:v;
}
```
