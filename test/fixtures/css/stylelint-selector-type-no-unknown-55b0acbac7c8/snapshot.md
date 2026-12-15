## tokenizes: tokens

```
ident[0,7] colon[7,8] function[8,18|8,17] ident[18,22] right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Ident[0,7] value="unknown"
    prelude[1]: Colon[7,8] value=":"
    prelude[2]: Function[8,23] name="nth-child" name[8,17]
      value: Ident[18,22] value="even"
    prelude[3]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
unknown:nth-child(even) {
}

```

## prints {"mode":"copy"}: code

```
unknown:nth-child(even) {}
```
