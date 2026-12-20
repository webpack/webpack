## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] delim[8,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
  rules[1]: QualifiedRule[8,18] block[11,18]
    prelude[0]: Delim[8,9] value="."
    prelude[1]: Whitespace[9,10] value=" "
    prelude[2]: Ident[10,11] value="b"
    declarations: Declaration[12,17] name="top" name[12,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
}
. b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{top:0}. b{top:0}
```

## prints {"mode":"copy"}: code

```
a{top:0}. b{top:0}
```
