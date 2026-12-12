## tokenizes: tokens

```
length 8846, sha256 686faeba23dec336
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,21] left-curly-bracket[21,22] delim[22,23] ident[23,26] left-curly-bracket[26,2
…
29] left-curly-bracket[929,930] ident[930,935] colon[935,936] ident[936,939] right-curly-bracket[939,940] right-curly-bracket[940,941] right-curly-bracket[941,942] right-curly-bracket[942,943] end=943
```

## parses: tree

```
length 14441, sha256 2e09caeffa6c97d8
Stylesheet[0,943]
  rules[0]: AtRule[0,39] name="layer" name[1,6] block[8,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: AtRule[9,38] name="media" name[1
…
[926,927] value="."
          prelude[1]: Ident[927,929] value="d1"
          declarations: Declaration[930,939] name="color" name[930,935] value[936,939]
            value: Ident[936,939] value="red"
```

## prints {"mode":"beautify"}: code

```
length 1655, sha256 741ac46c7d67a93c
@layer a {
  @media print {
    .a10 {
      color: red;
    }
  }
}@layer b {
  @media print {
    @supports (display:grid) {
      .b10 {
        color: red;
      }
    }
  }
}@layer a {
  @media p
…
 red;
    }
  }
}@layer a {
  @media print {
    .c1,.c2 {
      color: blue;
    }
  }
}@layer b {
  @media screen {
    @supports (display:grid) {
      .d1 {
        color: red;
      }
    }
  }
}
```

## prints {"mode":"minify"}: code

```
@layer a{@media print{.a10,.a7,.a8,.a9{color:red}.x{top:0}.c1,.c2,.c3,.e,.f{color:red}.c1,.c2{color:blue}}}@layer b{@media print{@supports(display:grid){.b10,.b7,.b8,.b9{color:red}}}@media screen{.b9,.d1,.d2,.d3,.d4{color:red}@supports(display:grid){.d1{color:red}}}}
```

## prints {"mode":"copy"}: code

```
length 943, sha256 ba684df5ad1e9116
@layer a{@media print{.a10{color:red}}}@layer b{@media print{@supports (display:grid){.b10{color:red}}}}@layer a{@media print{.a9{color:red}}}@layer b{@media print{@supports (display:grid){.b9{color:r
…
edia print{.e{color:red}}@media print{.f{color:red}}}@layer b{@media screen{.d4{color:red}}}@layer a{@media print{.c1,.c2{color:blue}}}@layer b{@media screen{@supports (display:grid){.d1{color:red}}}}
```
