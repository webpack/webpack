## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] ident[3,4] right-square-bracket[4,5] colon[5,6] ident[6,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: QualifiedRule[0,18] block[11,18]
    prelude[0]: SimpleBlock[0,5] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: Ident[3,4] value="b"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,11] value="hover"
    declarations: Declaration[12,17] name="top" name[12,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
  rules[1]: QualifiedRule[18,27] block[20,27]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,20] value="b"
    declarations: Declaration[21,26] name="top" name[21,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
[a="b"]:hover {
  top: 0;
}
.b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.b,[a=b]:hover{top:0}
```

## prints {"mode":"copy"}: code

```
[a=b]:hover{top:0}.b{top:0}
```
