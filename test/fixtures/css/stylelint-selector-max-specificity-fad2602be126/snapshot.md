## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] number[16,17]integer whitespace[17,18] ident[18,20] whitespace[20,21] delim[21,22] ident[22,25] right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[27,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,26] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="+"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Number[16,17] value=1 integer value[16,17]
      value[5]: Whitespace[17,18] value=" "
      value[6]: Ident[18,20] value="of"
      value[7]: Whitespace[20,21] value=" "
      value[8]: Delim[21,22] value="."
      value[9]: Ident[22,25] value="foo"
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n + 1 of .foo) {
}

```

## prints {"mode":"copy"}: code

```
:nth-child(2n + 1 of .foo) {}
```
