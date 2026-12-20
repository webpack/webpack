## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="media" name[1,6] block[8,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,17] block[10,17]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,16] name="top" name[11,14] value[15,16]
        value: Number[15,16] value=0 integer value[15,16]
    rules[1]: QualifiedRule[17,25] block[18,25]
      prelude: Ident[17,18] value="b"
      declarations: Declaration[19,24] name="top" name[19,22] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
@media x {
  a {
    top: 0;
  }
  b {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{a,b{top:0}}
```

## prints {"mode":"copy"}: code

```
@media x{a{top:0}b{top:0}}
```
