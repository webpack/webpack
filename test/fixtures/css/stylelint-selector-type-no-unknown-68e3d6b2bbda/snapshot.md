## tokenizes: tokens

```
ident[0,5] colon[5,6] function[6,10|6,9] colon[10,11] function[11,21|11,20] dimension[21,23|21,22|22,23]integer number[23,25]integer right-parenthesis[25,26] right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[28,30]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Function[6,27] name="not" name[6,9]
      value[0]: Colon[10,11] value=":"
      value[1]: Function[11,26] name="nth-child" name[11,20]
        value[0]: Dimension[21,23] name="n" value=2 integer name[22,23] value[21,22]
        value[1]: Number[23,25] value=1 integer value[23,25]
    prelude[3]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
input:not(:nth-child(2n + 1)) {
}

```

## prints {"mode":"copy"}: code

```
input:not(:nth-child(2n+1)) {}
```
