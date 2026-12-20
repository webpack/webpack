## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] at-keyword[4,14|5,14] whitespace[14,15] ident[15,16] whitespace[16,17] string[17,20|18,19] semicolon[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="x"
  rules[1]: AtRule[4,20] name="namespace" name[5,14]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,16] value="y"
    prelude[2]: Whitespace[16,17] value=" "
    prelude[3]: String[17,20] value="u" value[18,19]
  rules[2]: QualifiedRule[21,33] block[22,33]
    prelude: Ident[21,22] value="a"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
.x {
}
@namespace y "u";
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.x{}@namespace y "u";a{color:red}
```

## prints {"mode":"copy"}: code

```
.x{}@namespace y "u";a{color:red}
```
