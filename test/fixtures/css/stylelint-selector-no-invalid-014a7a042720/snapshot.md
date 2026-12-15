## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer whitespace[13,14] ident[14,16] whitespace[16,17] colon[17,18] colon[18,19] ident[19,25] right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[27,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,26] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,16] value="of"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Colon[17,18] value=":"
      value[5]: Colon[18,19] value=":"
      value[6]: Ident[19,25] value="before"
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n of ::before) {
}

```

## prints {"mode":"copy"}: code

```
:nth-child(2n of ::before) {}
```
