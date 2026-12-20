## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] ident[13,20] colon[20,21] number[21,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] dimension[27,30|27,28|28,30]integer right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[13,30] name="padding" name[13,20] value[21,30]
      value[0]: Number[21,22] value=0 integer value[21,22]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Dimension[27,30] name="px" value=2 integer name[28,30] value[27,28]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  padding: 0 2px 2px;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;padding:0 2px 2px}
```

## prints {"mode":"copy"}: code

```
.a{color:red;padding:0 2px 2px}
```
