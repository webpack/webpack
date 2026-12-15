## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] dimension[12,14|12,13|13,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] delim[17,18] whitespace[18,19] number[19,20]integer right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,21] name="nth-child" name[2,11]
      value[0]: Dimension[12,14] name="n" value=3 integer name[13,14] value[12,13]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Delim[15,16] value="+"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Delim[17,18] value="-"
      value[5]: Whitespace[18,19] value=" "
      value[6]: Number[19,20] value=6 integer value[19,20]
    prelude[3]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(3n + - 6) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(3n + - 6) {}
```
