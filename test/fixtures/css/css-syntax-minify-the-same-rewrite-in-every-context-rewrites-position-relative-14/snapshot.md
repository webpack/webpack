## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,14] colon[14,15] ident[15,23] semicolon[23,24] ident[24,31] colon[31,32] ident[32,37] semicolon[37,38] ident[38,44] colon[44,45] ident[45,52] semicolon[52,53] ident[53,64] colon[64,65] number[65,66]integer right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,67] block[5,67]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,23] name="position" name[6,14] value[15,23]
        value: Ident[15,23] value="relative"
      declarations[1]: Declaration[24,37] name="display" name[24,31] value[32,37]
        value: Ident[32,37] value="block"
      declarations[2]: Declaration[38,52] name="cursor" name[38,44] value[45,52]
        value: Ident[45,52] value="pointer"
      declarations[3]: Declaration[53,66] name="line-height" name[53,64] value[65,66]
        value: Number[65,66] value=0 integer value[65,66]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    position: relative;
    display: block;
    cursor: pointer;
    line-height: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
.p{.a{position:relative;display:block;cursor:pointer;line-height:0}}
```
