## tokenizes: tokens

```
ident[0,1] comment[1,12|3,10|1,3]/* left-square-bracket[12,13] ident[13,17] delim[17,18] string[18,24|19,23] right-square-bracket[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[26,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[12,25] value="["
      value[0]: Ident[13,17] value="attr"
      value[1]: Delim[17,18] value="="
      value[2]: String[18,24] value="test" value[19,23]
    prelude[2]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
a/*foo bar*/[attr="test"] {
}

```

## prints {"mode":"copy"}: code

```
a/*foo bar*/[attr="test"] {}
```
