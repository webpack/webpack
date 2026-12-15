## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] ident[14,15] right-parenthesis[15,16] whitespace[16,17] ident[17,19] comment[19,23|21,21|19,21]/* left-parenthesis[23,24] ident[24,25] colon[25,26] ident[26,27] right-parenthesis[27,28] right-parenthesis[28,29] whitespace[29,30] ident[30,33] whitespace[33,34] left-parenthesis[34,35] ident[35,36] colon[36,37] ident[37,38] right-parenthesis[38,39] left-curly-bracket[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="supports" name[1,9] block[39,53]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,29] value="("
      value[0]: SimpleBlock[11,16] value="("
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: Ident[14,15] value="b"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,19] value="OR"
      value[3]: SimpleBlock[23,28] value="("
        value[0]: Ident[24,25] value="c"
        value[1]: Colon[25,26] value=":"
        value[2]: Ident[26,27] value="d"
    prelude[2]: Whitespace[29,30] value=" "
    prelude[3]: Ident[30,33] value="and"
    prelude[4]: Whitespace[33,34] value=" "
    prelude[5]: SimpleBlock[34,39] value="("
      value[0]: Ident[35,36] value="e"
      value[1]: Colon[36,37] value=":"
      value[2]: Ident[37,38] value="f"
    rules: QualifiedRule[40,52] block[41,52]
      prelude: Ident[40,41] value="a"
      declarations: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports ((a:b) OR/**/(c:d)) and (e: f) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports((a:b) OR/**/(c:d)) and (e:f){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports ((a:b) OR/**/(c:d)) and (e:f){a{color:red}}
```
