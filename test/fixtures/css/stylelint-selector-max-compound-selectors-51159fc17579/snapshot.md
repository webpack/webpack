## tokenizes: tokens

```
whitespace[0,1] ident[1,2] whitespace[2,4] delim[4,5] whitespace[5,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,14] colon[14,15] whitespace[15,16] number[16,17]integer semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[1,20] block[9,20]
    prelude[0]: Ident[1,2] value="a"
    prelude[1]: Whitespace[2,4] value="  "
    prelude[2]: Delim[4,5] value=">"
    prelude[3]: Whitespace[5,7] value="  "
    prelude[4]: Ident[7,8] value="b"
    prelude[5]: Whitespace[8,9] value=" "
    declarations: Declaration[11,17] name="top" name[11,14] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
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
 a  >  b { top: 0; }
```
