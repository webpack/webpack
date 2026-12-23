## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,23] colon[23,24] number[24,25]integer whitespace[25,26] number[26,27]integer whitespace[27,28] number[28,29]integer dimension[29,34|29,32|32,34]integer semicolon[34,35] ident[35,42] colon[42,43] number[43,44]integer semicolon[44,45] ident[45,55] colon[55,56] ident[56,60] right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="scope" name[1,6] block[13,62]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,61] block[16,61]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations[0]: Declaration[17,34] name="margin" name[17,23] value[24,34]
        value[0]: Number[24,25] value=0 integer value[24,25]
        value[1]: Whitespace[25,26] value=" "
        value[2]: Number[26,27] value=0 integer value[26,27]
        value[3]: Whitespace[27,28] value=" "
        value[4]: Number[28,29] value=0 integer value[28,29]
        value[5]: Dimension[29,34] name="px" value=-15 integer name[32,34] value[29,32]
      declarations[1]: Declaration[35,44] name="padding" name[35,42] value[43,44]
        value: Number[43,44] value=0 integer value[43,44]
      declarations[2]: Declaration[45,60] name="list-style" name[45,55] value[56,60]
        value: Ident[56,60] value="none"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    margin: 0 0 0 -15px;
    padding: 0;
    list-style: none;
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
@scope(.card){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```
