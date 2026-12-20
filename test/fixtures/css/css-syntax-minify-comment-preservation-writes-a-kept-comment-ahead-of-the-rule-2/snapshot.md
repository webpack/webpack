## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* at-keyword[8,16|9,16] whitespace[16,17] string[17,24|18,23] semicolon[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[8,33]
  rules[0]: AtRule[8,24] name="charset" name[9,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: String[17,24] value="utf-8" value[18,23]
  rules[1]: QualifiedRule[25,33] block[26,33]
    prelude: Ident[25,26] value="a"
    declarations: Declaration[27,32] name="top" name[27,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
/*! h */
@charset "utf-8";
a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
/*! h */a{top:0}
```

## prints {"mode":"copy"}: code

```
/*! h */@charset "utf-8";a{top:0}
```
