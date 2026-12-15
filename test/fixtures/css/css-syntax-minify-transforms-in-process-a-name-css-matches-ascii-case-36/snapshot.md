## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] left-curly-bracket[16,17] right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] ident[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: AtRule[0,18] name="CHARSET" name[1,8] block[16,18]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
  rules[1]: QualifiedRule[18,24] block[19,24]
    prelude: Ident[18,19] value="a"
    declarations: Declaration[20,23] name="b" name[20,21] value[22,23]
      value: Ident[22,23] value="c"
```

## prints {"mode":"beautify"}: code

```
@CHARSET "utf-8" {
}
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
@CHARSET "utf-8"{}a{b:c}
```

## prints {"mode":"copy"}: code

```
@CHARSET "utf-8"{}a{b:c}
```
