## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,23] colon[23,24] number[24,25]integer semicolon[25,26] ident[26,45] colon[45,46] dimension[46,49|46,47|47,49]integer semicolon[49,50] ident[50,61] colon[61,62] dimension[62,65|62,63|63,65]integer right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: AtRule[0,67] name="scope" name[1,6] block[13,67]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,66] block[16,66]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations[0]: Declaration[17,25] name="margin" name[17,23] value[24,25]
        value: Number[24,25] value=0 integer value[24,25]
      declarations[1]: Declaration[26,49] name="margin-inline-start" name[26,45] value[46,49]
        value: Dimension[46,49] name="px" value=2 integer name[47,49] value[46,47]
      declarations[2]: Declaration[50,65] name="margin-left" name[50,61] value[62,65]
        value: Dimension[62,65] name="px" value=3 integer name[63,65] value[62,63]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```
