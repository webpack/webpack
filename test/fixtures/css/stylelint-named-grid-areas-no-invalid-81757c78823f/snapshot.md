## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] string[25,27|26,26] whitespace[27,28] string[28,30|29,29] whitespace[30,31] string[31,33|32,32] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="grid-template-areas" name[4,23] value[25,33]
      value[0]: String[25,27] value[26,26]
      value[1]: Whitespace[27,28] value=" "
      value[2]: String[28,30] value[29,29]
      value[3]: Whitespace[30,31] value=" "
      value[4]: String[31,33] value[32,32]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "" "" "";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:""""""}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas: "" "" ""; }
```
