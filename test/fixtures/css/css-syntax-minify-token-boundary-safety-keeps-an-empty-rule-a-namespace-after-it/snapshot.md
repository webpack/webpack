## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] ident[17,20] right-parenthesis[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,33|24,33] whitespace[33,34] ident[34,35] whitespace[35,36] string[36,39|37,38] semicolon[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: AtRule[0,23] name="supports" name[1,9] block[21,23]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,21] value="("
      value[0]: Ident[11,16] value="color"
      value[1]: Colon[16,17] value=":"
      value[2]: Ident[17,20] value="red"
  rules[1]: AtRule[23,39] name="namespace" name[24,33]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,35] value="y"
    prelude[2]: Whitespace[35,36] value=" "
    prelude[3]: String[36,39] value="u" value[37,38]
  rules[2]: QualifiedRule[40,52] block[41,52]
    prelude: Ident[40,41] value="a"
    declarations: Declaration[42,51] name="color" name[42,47] value[48,51]
      value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (color: red) {
}
@namespace y "u";
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@supports(color:red){}@namespace y "u";a{color:red}
```

## prints {"mode":"copy"}: code

```
@supports (color:red){}@namespace y "u";a{color:red}
```
