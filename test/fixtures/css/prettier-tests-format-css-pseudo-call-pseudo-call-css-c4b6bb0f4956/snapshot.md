## tokenizes: tokens

```
ident[0,3] colon[3,4] function[4,8|4,7] colon[8,9] ident[9,19] right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,24] block[21,24]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Function[4,20] name="not" name[4,7]
      value[0]: Colon[8,9] value=":"
      value[1]: Ident[9,19] value="last-child"
    prelude[3]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
div:not(:last-child) {}
```

## prints {"mode":"copy"}: code

```
div:not(:last-child) {
}

```
