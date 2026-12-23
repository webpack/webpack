## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,17] colon[17,18] number[18,19]integer whitespace[19,20] number[20,21]integer whitespace[21,22] number[22,23]integer dimension[23,28|23,26|26,28]integer semicolon[28,29] ident[29,36] colon[36,37] number[37,38]integer semicolon[38,39] ident[39,49] colon[49,50] ident[50,54] right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,55] block[10,55]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,28] name="margin" name[11,17] value[18,28]
        value[0]: Number[18,19] value=0 integer value[18,19]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Number[20,21] value=0 integer value[20,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,23] value=0 integer value[22,23]
        value[5]: Dimension[23,28] name="px" value=-15 integer name[26,28] value[23,26]
      declarations[1]: Declaration[29,38] name="padding" name[29,36] value[37,38]
        value: Number[37,38] value=0 integer value[37,38]
      declarations[2]: Declaration[39,54] name="list-style" name[39,49] value[50,54]
        value: Ident[50,54] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    margin: 0 0 0 -15px;
    padding: 0;
    list-style: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{margin:0 0 0-15px;padding:0;list-style:none}}
```
