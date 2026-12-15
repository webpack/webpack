## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] ident[9,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] at-keyword[14,20|15,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] whitespace[40,41] ident[41,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] delim[46,47] whitespace[47,48] ident[48,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,53] at-keyword[53,59|54,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,62] ident[62,67] colon[67,68] whitespace[68,69] ident[69,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,76] right-curly-bracket[76,77] whitespace[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules[0]: QualifiedRule[0,40] block[5,40]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,38] block[12,38]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Whitespace[8,9] value=" "
      prelude[2]: Ident[9,11] value="h2"
      prelude[3]: Whitespace[11,12] value=" "
      rules: AtRule[14,36] name="media" name[15,20] block[21,36]
        prelude: Whitespace[20,21] value=" "
        declarations: Declaration[23,33] name="color" name[23,28] value[30,33]
          value: Ident[30,33] value="red"
  rules[1]: QualifiedRule[41,79] block[44,79]
    prelude[0]: Ident[41,43] value="h1"
    prelude[1]: Whitespace[43,44] value=" "
    rules: QualifiedRule[46,77] block[51,77]
      prelude[0]: Delim[46,47] value="&"
      prelude[1]: Whitespace[47,48] value=" "
      prelude[2]: Ident[48,50] value="h2"
      prelude[3]: Whitespace[50,51] value=" "
      rules: AtRule[53,75] name="media" name[54,59] block[60,75]
        prelude: Whitespace[59,60] value=" "
        declarations: Declaration[62,72] name="color" name[62,67] value[69,72]
          value: Ident[69,72] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo {
  & h2 {
    @media {
      color: red;
    }
  }
}
h1 {
  & h2 {
    @media {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{& h2{@media{color:red}}}h1{& h2{@media{color:red}}}
```

## prints {"mode":"copy"}: code

```
.foo { & h2 { @media { color: red; } } } h1 { & h2 { @media { color: red; } } }
```
