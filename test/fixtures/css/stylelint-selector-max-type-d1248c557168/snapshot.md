## tokenizes: tokens

```
ident[0,14] colon[14,15] colon[15,16] function[16,21|16,20] ident[21,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[26,28]
    prelude[0]: Ident[0,14] value="custom-element"
    prelude[1]: Colon[14,15] value=":"
    prelude[2]: Colon[15,16] value=":"
    prelude[3]: Function[16,25] name="part" name[16,20]
      value: Ident[21,24] value="foo"
    prelude[4]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
custom-element::part(foo) {
}

```

## prints {"mode":"copy"}: code

```
custom-element::part(foo) {}
```
