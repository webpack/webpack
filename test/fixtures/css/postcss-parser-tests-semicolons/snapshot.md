## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] semicolon[3,4] semicolon[4,5] whitespace[5,10] ident[10,15] colon[15,16] whitespace[16,17] ident[17,22] semicolon[22,23] whitespace[23,28] semicolon[28,29] whitespace[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] whitespace[33,35] ident[35,38] left-curly-bracket[38,39] ident[39,40] colon[40,41] ident[41,42] semicolon[42,43] right-curly-bracket[43,44] whitespace[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,48] colon[48,49] ident[49,51] right-curly-bracket[51,52] semicolon[52,53] whitespace[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,57] colon[57,58] ident[58,59] right-curly-bracket[59,60] whitespace[60,61] semicolon[61,62] whitespace[62,63] at-keyword[63,65|64,65] whitespace[65,66] ident[66,70] semicolon[70,71] whitespace[71,72] comment[72,83|74,81|72,74]/* whitespace[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules[0]: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[10,22] name="color" name[10,15] value[17,22]
      value: Ident[17,22] value="black"
  rules[1]: QualifiedRule[35,44] block[38,44]
    prelude: Ident[35,38] value="aaa"
    declarations: Declaration[39,42] name="b" name[39,40] value[41,42]
      value: Ident[41,42] value="c"
  rules[2]: QualifiedRule[45,52] block[46,52]
    prelude: Ident[45,46] value="a"
    declarations: Declaration[47,51] name="b" name[47,48] value[49,51]
      value: Ident[49,51] value="cc"
  rules[3]: QualifiedRule[52,60] block[55,60]
    prelude[0]: Semicolon[52,53] value=";"
    prelude[1]: Whitespace[53,54] value="\n"
    prelude[2]: Ident[54,55] value="a"
    declarations: Declaration[56,59] name="b" name[56,57] value[58,59]
      value: Ident[58,59] value="c"
```

## parses: errors

```
error[84,84]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  color: black;
}

aaa {
  b: c;
}
a {
  b: cc;
}
; a {
  b: c;
}
/*     ^ */

```

## prints {"mode":"minify"}: code

```
a{color:#000}aaa{b:c}a{b:cc};a{b:c}
```

## prints {"mode":"copy"}: code

```
a {;;
    color: black;
    ; ;
}

aaa{b:c;}
a{b:cc};
a{b:c} ;
@a bbbb;
/*     ^ */

```
