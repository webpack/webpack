## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: AtRule[0,18] name="charset" name[1,8] block[16,18]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
  rules[1]: QualifiedRule[19,36] block[21,36]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
    declarations: Declaration[23,33] name="color" name[23,28] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
@charset "utf-8" {
}
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@charset "utf-8"{}a{color:red}
```

## prints {"mode":"copy"}: code

```
@charset "utf-8"{}
a { color: red; }
```
