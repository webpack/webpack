## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,11|7,10] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] delim[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,19] block[12,19]
    prelude: SimpleBlock[0,12] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,11] value="a:b" value[7,10]
    declarations: Declaration[13,18] name="top" name[13,16] value[17,18]
      value: Number[17,18] value=0 integer value[17,18]
  rules[1]: QualifiedRule[19,28] block[21,28]
    prelude[0]: Delim[19,20] value="."
    prelude[1]: Ident[20,21] value="b"
    declarations: Declaration[22,27] name="top" name[22,25] value[26,27]
      value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
[href="a:b"] {
  top: 0;
}
.b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.b,[href="a:b"]{top:0}
```

## prints {"mode":"copy"}: code

```
[href="a:b"]{top:0}.b{top:0}
```
