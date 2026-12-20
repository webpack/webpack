## tokenizes: tokens

```
ident[0,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,28] colon[28,29] whitespace[29,30] number[30,33]number whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[13,35]
    prelude[0]: Ident[0,12] value="feDropShadow"
    prelude[1]: Whitespace[12,13] value=" "
    declarations: Declaration[15,34] name="flood-opacity" name[15,28] value[30,33]
      value: Number[30,33] value=0.5 value[30,33]
```

## prints {"mode":"beautify"}: code

```
feDropShadow {
  flood-opacity: 0.5;
}

```

## prints {"mode":"minify"}: code

```
feDropShadow{flood-opacity:.5}
```

## prints {"mode":"copy"}: code

```
feDropShadow { flood-opacity: 0.5 }
```
