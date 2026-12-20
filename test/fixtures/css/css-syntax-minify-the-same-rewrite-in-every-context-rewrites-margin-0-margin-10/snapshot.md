## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,39] colon[39,40] dimension[40,43|40,41|41,43]integer semicolon[43,44] ident[44,55] colon[55,56] dimension[56,59|56,57|57,59]integer right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[2,61]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,60] block[10,60]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,19] name="margin" name[11,17] value[18,19]
        value: Number[18,19] value=0 integer value[18,19]
      declarations[1]: Declaration[20,43] name="margin-inline-start" name[20,39] value[40,43]
        value: Dimension[40,43] name="px" value=2 integer name[41,43] value[40,41]
      declarations[2]: Declaration[44,59] name="margin-left" name[44,55] value[56,59]
        value: Dimension[56,59] name="px" value=3 integer name[57,59] value[56,57]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{margin:0;margin-inline-start:2px;margin-left:3px}}
```
