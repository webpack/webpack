## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] number[13,14]integer semicolon[14,15] ident[15,22] colon[22,23] number[23,24]integer semicolon[24,25] ident[25,35] colon[35,36] ident[36,40] semicolon[40,41] ident[41,52] colon[52,53] dimension[53,58|53,56|56,58]integer right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,59] block[5,59]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,14] name="margin" name[6,12] value[13,14]
        value: Number[13,14] value=0 integer value[13,14]
      declarations[1]: Declaration[15,24] name="padding" name[15,22] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
      declarations[2]: Declaration[25,40] name="list-style" name[25,35] value[36,40]
        value: Ident[36,40] value="none"
      declarations[3]: Declaration[41,58] name="margin-left" name[41,52] value[53,58]
        value: Dimension[53,58] name="px" value=-15 integer name[56,58] value[53,56]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    margin: 0;
    padding: 0;
    list-style: none;
    margin-left: -15px;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
.p{.a{margin:0;padding:0;list-style:none;margin-left:-15px}}
```
