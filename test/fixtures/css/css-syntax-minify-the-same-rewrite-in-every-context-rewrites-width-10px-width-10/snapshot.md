## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] dimension[24,28|24,26|26,28]integer semicolon[28,29] ident[29,34] colon[34,35] function[35,40|35,39] function[40,44|40,43] ident[44,47] right-parenthesis[47,48] delim[48,49] number[49,50]integer right-parenthesis[50,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="scope" name[1,6] block[14,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,52] block[17,52]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,28] name="width" name[18,23] value[24,28]
        value: Dimension[24,28] name="px" value=10 integer name[26,28] value[24,26]
      declarations[1]: Declaration[29,51] name="width" name[29,34] value[35,51]
        value: Function[35,51] name="calc" name[35,39]
          value[0]: Function[40,48] name="var" name[40,43]
            value: Ident[44,47] value="--w"
          value[1]: Delim[48,49] value="*"
          value[2]: Number[49,50] value=2 integer value[49,50]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{width:10px;width:calc(var(--w)*2)}}
```
