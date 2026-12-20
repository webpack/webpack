## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,17] colon[17,18] ident[18,25] semicolon[25,26] ident[26,37] colon[37,38] number[38,39]integer semicolon[39,40] ident[40,47] colon[47,48] ident[48,53] semicolon[53,54] ident[54,62] colon[62,63] ident[63,71] right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[2,73]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,72] block[10,72]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,25] name="cursor" name[11,17] value[18,25]
        value: Ident[18,25] value="pointer"
      declarations[1]: Declaration[26,39] name="line-height" name[26,37] value[38,39]
        value: Number[38,39] value=0 integer value[38,39]
      declarations[2]: Declaration[40,53] name="display" name[40,47] value[48,53]
        value: Ident[48,53] value="block"
      declarations[3]: Declaration[54,71] name="position" name[54,62] value[63,71]
        value: Ident[63,71] value="relative"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    cursor: pointer;
    line-height: 0;
    display: block;
    position: relative;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{cursor:pointer;line-height:0;display:block;position:relative}}
```
