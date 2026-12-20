## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] ident[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: AtRule[0,16] name="CHARSET" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
  rules[1]: QualifiedRule[17,23] block[18,23]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,22] name="b" name[19,20] value[21,22]
      value: Ident[21,22] value="c"
```

## prints {"mode":"beautify"}: code

```
@CHARSET "utf-8";
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{b:c}
```

## prints {"mode":"copy"}: code

```
@CHARSET "utf-8";a{b:c}
```
