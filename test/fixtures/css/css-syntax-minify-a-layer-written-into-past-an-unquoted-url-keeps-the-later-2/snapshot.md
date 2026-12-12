## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] right-curly-bracket[18,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] url[32,40|37,39] right-curly-bracket[40,41] at-keyword[41,47|42,47] whitespace[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,51] left-curly-bracket[51,52] ident[52,53] colon[53,54] ident[54,55] right-curly-bracket[55,56] right-curly-bracket[56,57] right-curly-bracket[57,58] at-keyword[58,64|59,64] whitespace[64,65] ident[65,66] left-curly-bracket[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,70] colon[70,71] ident[71,72] right-curly-bracket[72,73] right-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[2,75]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="z"
    rules[0]: AtRule[3,19] name="layer" name[4,9] block[11,19]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,11] value="x"
      rules: QualifiedRule[12,18] block[13,18]
        prelude: Ident[12,13] value="a"
        declarations: Declaration[14,17] name="b" name[14,15] value[16,17]
          value: Ident[16,17] value="c"
    rules[1]: AtRule[19,58] name="media" name[20,25] block[27,58]
      prelude[0]: Whitespace[25,26] value=" "
      prelude[1]: Ident[26,27] value="p"
      rules[0]: QualifiedRule[28,41] block[29,41]
        prelude: Ident[28,29] value="q"
        declarations: Declaration[30,40] name="r" name[30,31] value[32,40]
          value: Url[32,40] value="/*" value[37,39]
      rules[1]: AtRule[41,57] name="layer" name[42,47] block[49,57]
        prelude[0]: Whitespace[47,48] value=" "
        prelude[1]: Ident[48,49] value="x"
        rules: QualifiedRule[50,56] block[51,56]
          prelude: Ident[50,51] value="d"
          declarations: Declaration[52,55] name="e" name[52,53] value[54,55]
            value: Ident[54,55] value="f"
    rules[2]: AtRule[58,74] name="layer" name[59,64] block[66,74]
      prelude[0]: Whitespace[64,65] value=" "
      prelude[1]: Ident[65,66] value="x"
      rules: QualifiedRule[67,73] block[68,73]
        prelude: Ident[67,68] value="d"
        declarations: Declaration[69,72] name="e" name[69,70] value[71,72]
          value: Ident[71,72] value="g"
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
      r: URL( /*);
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
.z{@layer x{a{b:c}}@media p{q{r:URL( /*)}@layer x{d{e:f}}}@layer x{d{e:g}}}
```
