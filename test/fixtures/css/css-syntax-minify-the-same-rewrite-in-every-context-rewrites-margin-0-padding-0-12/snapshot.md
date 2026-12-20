## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,25] colon[25,26] number[26,27]integer semicolon[27,28] ident[28,35] colon[35,36] number[36,37]integer semicolon[37,38] ident[38,48] colon[48,49] ident[49,53] semicolon[53,54] ident[54,65] colon[65,66] dimension[66,71|66,69|69,71]integer right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: AtRule[0,73] name="starting-style" name[1,15] block[15,73]
    rules: QualifiedRule[16,72] block[18,72]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,27] name="margin" name[19,25] value[26,27]
        value: Number[26,27] value=0 integer value[26,27]
      declarations[1]: Declaration[28,37] name="padding" name[28,35] value[36,37]
        value: Number[36,37] value=0 integer value[36,37]
      declarations[2]: Declaration[38,53] name="list-style" name[38,48] value[49,53]
        value: Ident[49,53] value="none"
      declarations[3]: Declaration[54,71] name="margin-left" name[54,65] value[66,71]
        value: Dimension[66,71] name="px" value=-15 integer name[69,71] value[66,69]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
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
@starting-style{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{margin:0;padding:0;list-style:none;margin-left:-15px}}
```
