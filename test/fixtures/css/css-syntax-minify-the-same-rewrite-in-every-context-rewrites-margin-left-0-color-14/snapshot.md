## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,25] colon[25,26] ident[26,29] semicolon[29,30] ident[30,49] colon[49,50] dimension[50,53|50,51|51,53]integer semicolon[53,54] ident[54,61] colon[61,62] ident[62,67] right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[2,69]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,68] block[5,68]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,19] name="margin-left" name[6,17] value[18,19]
        value: Number[18,19] value=0 integer value[18,19]
      declarations[1]: Declaration[20,29] name="color" name[20,25] value[26,29]
        value: Ident[26,29] value="red"
      declarations[2]: Declaration[30,53] name="margin-inline-start" name[30,49] value[50,53]
        value: Dimension[50,53] name="px" value=8 integer name[51,53] value[50,51]
      declarations[3]: Declaration[54,67] name="display" name[54,61] value[62,67]
        value: Ident[62,67] value="block"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    margin-left: 0;
    color: red;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
.p{.a{margin-left:0;color:red;margin-inline-start:8px;display:block}}
```
