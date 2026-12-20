## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] right-curly-bracket[18,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] url[32,39|36,38] right-curly-bracket[39,40] at-keyword[40,46|41,46] whitespace[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,52] colon[52,53] ident[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] right-curly-bracket[56,57] at-keyword[57,63|58,63] whitespace[63,64] ident[64,65] left-curly-bracket[65,66] ident[66,67] left-curly-bracket[67,68] ident[68,69] colon[69,70] ident[70,71] right-curly-bracket[71,72] right-curly-bracket[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[2,74]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="z"
    rules[0]: AtRule[3,19] name="layer" name[4,9] block[11,19]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,11] value="x"
      rules: QualifiedRule[12,18] block[13,18]
        prelude: Ident[12,13] value="a"
        declarations: Declaration[14,17] name="b" name[14,15] value[16,17]
          value: Ident[16,17] value="c"
    rules[1]: AtRule[19,57] name="media" name[20,25] block[27,57]
      prelude[0]: Whitespace[25,26] value=" "
      prelude[1]: Ident[26,27] value="p"
      rules[0]: QualifiedRule[28,40] block[29,40]
        prelude: Ident[28,29] value="q"
        declarations: Declaration[30,39] name="r" name[30,31] value[32,39]
          value: Url[32,39] value="/*" value[36,38]
      rules[1]: AtRule[40,56] name="layer" name[41,46] block[48,56]
        prelude[0]: Whitespace[46,47] value=" "
        prelude[1]: Ident[47,48] value="x"
        rules: QualifiedRule[49,55] block[50,55]
          prelude: Ident[49,50] value="d"
          declarations: Declaration[51,54] name="e" name[51,52] value[53,54]
            value: Ident[53,54] value="f"
    rules[2]: AtRule[57,73] name="layer" name[58,63] block[65,73]
      prelude[0]: Whitespace[63,64] value=" "
      prelude[1]: Ident[64,65] value="x"
      rules: QualifiedRule[66,72] block[67,72]
        prelude: Ident[66,67] value="d"
        declarations: Declaration[68,71] name="e" name[68,69] value[70,71]
          value: Ident[70,71] value="g"
```

## prints {"mode":"beautify"}: code

```
.z {
  @layer x {
    a {
      b: c;
    }
  }
  @media p {
    q {
      r: url(/*);
    }
    @layer x {
      d {
        e: f;
      }
    }
  }
  @layer x {
    d {
      e: g;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.z{@layer x{a{b:c}}@media p{q{r:url(/*)}@layer x{d{e:f}}}@layer x{d{e:g}}}
```

## prints {"mode":"copy"}: code

```
.z{@layer x{a{b:c}}@media p{q{r:url(/*)}@layer x{d{e:f}}}@layer x{d{e:g}}}
```
