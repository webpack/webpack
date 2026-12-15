## tokenizes: tokens

```
at-keyword[0,9|1,9] left-parenthesis[9,10] right-parenthesis[10,11] ident[11,13] whitespace[13,14] left-parenthesis[14,15] left-parenthesis[15,16] left-parenthesis[16,17] left-parenthesis[17,18] left-parenthesis[18,19] right-parenthesis[19,20] right-parenthesis[20,21] right-parenthesis[21,22] right-parenthesis[22,23] right-parenthesis[23,24] ident[24,26] whitespace[26,27] left-parenthesis[27,28] left-parenthesis[28,29] right-parenthesis[29,30] right-parenthesis[30,31] left-curly-bracket[31,32] at-keyword[32,52|33,52] string[52,54|53,53] comma[54,55] ident[55,56] left-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="supports" name[1,9] block[31,57]
    prelude[0]: SimpleBlock[9,11] value="("
    prelude[1]: Ident[11,13] value="or"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: SimpleBlock[14,24] value="("
      value: SimpleBlock[15,23] value="("
        value: SimpleBlock[16,22] value="("
          value: SimpleBlock[17,21] value="("
            value: SimpleBlock[18,20] value="("
    prelude[4]: Ident[24,26] value="or"
    prelude[5]: Whitespace[26,27] value=" "
    prelude[6]: SimpleBlock[27,31] value="("
      value: SimpleBlock[28,30] value="("
    rules: AtRule[32,57] name="font-feature-values" name[33,52] block[56,57]
      prelude[0]: String[52,54] value[53,53]
      prelude[1]: Comma[54,55] value=","
      prelude[2]: Ident[55,56] value="a"
```

## prints {"mode":"beautify"}: code

```
@supports () or ((((())))) or (()) {
  @font-feature-values "", a {
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(){@font-feature-values"",a{}}
```

## prints {"mode":"copy"}: code

```
@supports()or ((((()))))or (()){@font-feature-values"",a{
```
