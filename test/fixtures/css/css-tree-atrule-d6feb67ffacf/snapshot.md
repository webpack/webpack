## tokenizes: tokens

```
at-keyword[0,15|1,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="starting-style" name[1,15] block[16,31]
    prelude: Whitespace[15,16] value=" "
    rules: QualifiedRule[18,29] block[27,29]
      prelude[0]: Ident[18,26] value="selector"
      prelude[1]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  selector {
  }
}

```

## prints {"mode":"copy"}: code

```
@starting-style { selector {} }
```
