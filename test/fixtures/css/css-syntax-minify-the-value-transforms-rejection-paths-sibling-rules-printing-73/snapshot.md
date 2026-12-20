## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,16] whitespace[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,25] block[18,25]
    prelude[0]: Ident[8,9] value="b"
    prelude[1]: Colon[9,10] value=":"
    prelude[2]: Ident[10,16] value="before"
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: Ident[17,18] value="c"
    declarations: Declaration[19,24] name="top" name[19,22] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
b:before c {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}b:before c{top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}b:before c{top:0}
```
