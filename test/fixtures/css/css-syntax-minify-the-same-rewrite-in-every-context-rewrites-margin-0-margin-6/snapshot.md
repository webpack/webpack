## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,24] colon[24,25] number[25,26]integer semicolon[26,27] ident[27,46] colon[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] ident[51,62] colon[62,63] dimension[63,66|63,64|64,66]integer right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: AtRule[0,68] name="scope" name[1,6] block[14,68]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,67] block[17,67]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,26] name="margin" name[18,24] value[25,26]
        value: Number[25,26] value=0 integer value[25,26]
      declarations[1]: Declaration[27,50] name="margin-inline-start" name[27,46] value[47,50]
        value: Dimension[47,50] name="px" value=2 integer name[48,50] value[47,48]
      declarations[2]: Declaration[51,66] name="margin-left" name[51,62] value[63,66]
        value: Dimension[63,66] name="px" value=3 integer name[64,66] value[63,64]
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
@scope (.card){.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```
