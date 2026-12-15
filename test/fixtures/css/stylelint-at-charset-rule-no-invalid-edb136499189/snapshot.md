## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] ident[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: AtRule[0,19] name="charset" name[1,8] block[17,19]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
    prelude[2]: Whitespace[16,17] value=" "
  rules[1]: QualifiedRule[20,37] block[22,37]
    prelude[0]: Ident[20,21] value="a"
    prelude[1]: Whitespace[21,22] value=" "
    declarations: Declaration[24,34] name="color" name[24,29] value[31,34]
      value: Ident[31,34] value="red"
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
@charset "utf-8" {}
a { color: red; }
```
