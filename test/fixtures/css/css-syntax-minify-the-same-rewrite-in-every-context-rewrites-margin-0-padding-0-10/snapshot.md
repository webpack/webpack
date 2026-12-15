## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,24] colon[24,25] number[25,26]integer semicolon[26,27] ident[27,34] colon[34,35] number[35,36]integer semicolon[36,37] ident[37,47] colon[47,48] ident[48,52] semicolon[52,53] ident[53,64] colon[64,65] dimension[65,70|65,68|68,70]integer right-curly-bracket[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: AtRule[0,72] name="scope" name[1,6] block[14,72]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,71] block[17,71]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,26] name="margin" name[18,24] value[25,26]
        value: Number[25,26] value=0 integer value[25,26]
      declarations[1]: Declaration[27,36] name="padding" name[27,34] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
      declarations[2]: Declaration[37,52] name="list-style" name[37,47] value[48,52]
        value: Ident[48,52] value="none"
      declarations[3]: Declaration[53,70] name="margin-left" name[53,64] value[65,70]
        value: Dimension[65,70] name="px" value=-15 integer name[68,70] value[65,68]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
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
@scope(.card){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{margin:0;padding:0;list-style:none;margin-left:-15px}}
```
