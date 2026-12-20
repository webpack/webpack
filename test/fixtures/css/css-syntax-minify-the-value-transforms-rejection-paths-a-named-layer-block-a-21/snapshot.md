## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] right-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,43] colon[43,44] string[44,57|45,56] right-curly-bracket[57,58] at-keyword[58,64|59,64] whitespace[64,65] ident[65,66] left-curly-bracket[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,74] colon[74,75] ident[75,79] right-curly-bracket[79,80] right-curly-bracket[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: AtRule[0,82] name="media" name[1,6] block[10,82]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,33] name="layer" name[12,17] block[19,33]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="x"
      rules: QualifiedRule[20,32] block[21,32]
        prelude: Ident[20,21] value="a"
        declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
          value: Ident[28,31] value="red"
    rules[1]: QualifiedRule[33,58] block[35,58]
      prelude[0]: Delim[33,34] value="."
      prelude[1]: Ident[34,35] value="b"
      declarations: Declaration[36,57] name="content" name[36,43] value[44,57]
        value: String[44,57] value="\\@layer x{" value[45,56]
    rules[2]: AtRule[58,81] name="layer" name[59,64] block[66,81]
      prelude[0]: Whitespace[64,65] value=" "
      prelude[1]: Ident[65,66] value="x"
      rules: QualifiedRule[67,80] block[68,80]
        prelude: Ident[67,68] value="c"
        declarations: Declaration[69,79] name="color" name[69,74] value[75,79]
          value: Ident[75,79] value="lime"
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
    content: "\\@layer x{";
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
@media all{@layer x{a{color:red}c{color:lime}}.b{content:"\\@layer x{"}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer x{a{color:red}}.b{content:"\\@layer x{"}@layer x{c{color:lime}}}
```
