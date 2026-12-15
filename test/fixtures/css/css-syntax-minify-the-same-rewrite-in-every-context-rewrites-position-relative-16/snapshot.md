## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,19] colon[19,20] ident[20,28] semicolon[28,29] ident[29,36] colon[36,37] ident[37,42] semicolon[42,43] ident[43,49] colon[49,50] ident[50,57] semicolon[57,58] ident[58,69] colon[69,70] number[70,71]integer right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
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
      declarations[0]: Declaration[11,28] name="position" name[11,19] value[20,28]
        value: Ident[20,28] value="relative"
      declarations[1]: Declaration[29,42] name="display" name[29,36] value[37,42]
        value: Ident[37,42] value="block"
      declarations[2]: Declaration[43,57] name="cursor" name[43,49] value[50,57]
        value: Ident[50,57] value="pointer"
      declarations[3]: Declaration[58,71] name="line-height" name[58,69] value[70,71]
        value: Number[70,71] value=0 integer value[70,71]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    position: relative;
    display: block;
    cursor: pointer;
    line-height: 0;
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
.p{&:hover{position:relative;display:block;cursor:pointer;line-height:0}}
```
