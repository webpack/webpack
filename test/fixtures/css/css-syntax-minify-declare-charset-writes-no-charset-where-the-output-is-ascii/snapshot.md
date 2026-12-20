## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: QualifiedRule[17,25] block[18,25]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,24] name="top" name[19,22] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
@charset "UTF-8";
a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}
```

## prints {"mode":"minify","declareCharset":true}: code

```
a{top:0}
```

## prints {"mode":"copy"}: code

```
@charset "UTF-8";a{top:0}
```
