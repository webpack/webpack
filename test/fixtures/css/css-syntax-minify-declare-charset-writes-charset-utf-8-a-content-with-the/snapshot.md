## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,26] colon[26,27] string[27,31|28,30] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: QualifiedRule[17,32] block[18,32]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,31] name="content" name[19,26] value[27,31]
      value: String[27,31] value="😀" value[28,30]
```

## prints {"mode":"beautify"}: code

```
@charset "UTF-8";
a {
  content: "😀";
}

```

## prints {"mode":"minify"}: code

```
a{content:"😀"}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";a{content:"😀"}
```

## prints {"mode":"copy"}: code

```
@charset "UTF-8";a{content:"😀"}
```
