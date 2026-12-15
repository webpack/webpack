## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] delim[17,18] ident[18,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: QualifiedRule[17,27] block[20,27]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,20] value="😀"
    declarations: Declaration[21,26] name="top" name[21,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
@charset "UTF-8";
.😀 {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.😀{top:0}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";.😀{top:0}
```

## prints {"mode":"copy"}: code

```
@charset "UTF-8";.😀{top:0}
```
