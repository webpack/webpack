## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] right-curly-bracket[18,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,27] left-curly-bracket[27,28] delim[28,29] ident[29,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] function[36,40|36,39] string[40,44|41,43] right-parenthesis[44,45] right-curly-bracket[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,49] colon[49,50] url[50,59|54,58] right-curly-bracket[59,60] at-keyword[60,66|61,66] whitespace[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,70] left-curly-bracket[70,71] ident[71,72] colon[72,73] ident[73,74] right-curly-bracket[74,75] right-curly-bracket[75,76] right-curly-bracket[76,77] at-keyword[77,83|78,83] whitespace[83,84] ident[84,85] left-curly-bracket[85,86] ident[86,87] left-curly-bracket[87,88] ident[88,89] colon[89,90] ident[90,91] right-curly-bracket[91,92] right-curly-bracket[92,93] right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: QualifiedRule[0,94] block[2,94]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="z"
    rules[0]: AtRule[3,19] name="layer" name[4,9] block[11,19]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,11] value="x"
      rules: QualifiedRule[12,18] block[13,18]
        prelude: Ident[12,13] value="a"
        declarations: Declaration[14,17] name="b" name[14,15] value[16,17]
          value: Ident[16,17] value="c"
    rules[1]: AtRule[19,77] name="media" name[20,25] block[27,77]
      prelude[0]: Whitespace[25,26] value=" "
      prelude[1]: Ident[26,27] value="p"
      rules[0]: QualifiedRule[28,46] block[33,46]
        prelude[0]: Delim[28,29] value="."
        prelude[1]: Ident[29,33] value="u:b"
        declarations: Declaration[34,45] name="r" name[34,35] value[36,45]
          value: Function[36,45] name="url" name[36,39]
            value: String[40,44] value="/*" value[41,43]
      rules[1]: QualifiedRule[46,60] block[47,60]
        prelude: Ident[46,47] value="q"
        declarations: Declaration[48,59] name="s" name[48,49] value[50,59]
          value: Url[50,59] value=")/*" value[54,58]
      rules[2]: AtRule[60,76] name="layer" name[61,66] block[68,76]
        prelude[0]: Whitespace[66,67] value=" "
        prelude[1]: Ident[67,68] value="x"
        rules: QualifiedRule[69,75] block[70,75]
          prelude: Ident[69,70] value="d"
          declarations: Declaration[71,74] name="e" name[71,72] value[73,74]
            value: Ident[73,74] value="f"
    rules[2]: AtRule[77,93] name="layer" name[78,83] block[85,93]
      prelude[0]: Whitespace[83,84] value=" "
      prelude[1]: Ident[84,85] value="x"
      rules: QualifiedRule[86,92] block[87,92]
        prelude: Ident[86,87] value="d"
        declarations: Declaration[88,91] name="e" name[88,89] value[90,91]
          value: Ident[90,91] value="g"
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
    .u\:b {
      r: url("/*");
    }
    q {
      s: url(\)/*);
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
.z{@layer x{a{b:c}}@media p{.u\:b{r:url(/*)}q{s:url(\)/*)}@layer x{d{e:f}}}@layer x{d{e:g}}}
```

## prints {"mode":"copy"}: code

```
.z{@layer x{a{b:c}}@media p{.u\:b{r:url("/*")}q{s:url(\)/*)}@layer x{d{e:f}}}@layer x{d{e:g}}}
```
