## tokenizes: tokens

```
whitespace[0,1] ident[1,2] delim[2,3] whitespace[3,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,12] colon[12,13] whitespace[13,14] number[14,15]integer semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[1,18] block[7,18]
    prelude[0]: Ident[1,2] value="a"
    prelude[1]: Delim[2,3] value=">"
    prelude[2]: Whitespace[3,5] value="  "
    prelude[3]: Ident[5,6] value="b"
    prelude[4]: Whitespace[6,7] value=" "
    declarations: Declaration[9,15] name="top" name[9,12] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a > b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a>b{top:0}
```

## prints {"mode":"copy"}: code

```
 a>  b { top: 0; }
```
