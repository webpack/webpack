## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] right-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,43] colon[43,44] string[44,58|45,57] right-curly-bracket[58,59] at-keyword[59,65|60,65] whitespace[65,66] ident[66,67] left-curly-bracket[67,68] ident[68,69] left-curly-bracket[69,70] ident[70,75] colon[75,76] ident[76,80] right-curly-bracket[80,81] right-curly-bracket[81,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: AtRule[0,83] name="media" name[1,6] block[10,83]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,33] name="layer" name[12,17] block[19,33]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="x"
      rules: QualifiedRule[20,32] block[21,32]
        prelude: Ident[20,21] value="a"
        declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
          value: Ident[28,31] value="red"
    rules[1]: QualifiedRule[33,59] block[35,59]
      prelude[0]: Delim[33,34] value="."
      prelude[1]: Ident[34,35] value="b"
      declarations: Declaration[36,58] name="content" name[36,43] value[44,58]
        value: String[44,58] value="'\"@layer x{" value[45,57]
    rules[2]: AtRule[59,82] name="layer" name[60,65] block[67,82]
      prelude[0]: Whitespace[65,66] value=" "
      prelude[1]: Ident[66,67] value="x"
      rules: QualifiedRule[68,81] block[69,81]
        prelude: Ident[68,69] value="c"
        declarations: Declaration[70,80] name="color" name[70,75] value[76,80]
          value: Ident[76,80] value="lime"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer x {
    a {
      color: red;
    }
  }
  .b {
    content: "'\"@layer x{";
  }
  @layer x {
    c {
      color: lime;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer x{a{color:red}c{color:lime}}.b{content:"'\"@layer x{"}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer x{a{color:red}}.b{content:"'\"@layer x{"}@layer x{c{color:lime}}}
```
