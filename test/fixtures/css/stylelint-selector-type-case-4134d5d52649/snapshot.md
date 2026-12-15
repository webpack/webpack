## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] dimension[12,14|12,13|13,14]integer whitespace[14,15] delim[15,16] whitespace[16,17] number[17,18]integer right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,19] name="nth-child" name[2,11]
      value[0]: Dimension[12,14] name="n" value=3 integer name[13,14] value[12,13]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Delim[15,16] value="+"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Number[17,18] value=1 integer value[17,18]
    prelude[3]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(3n + 1) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(3n + 1) {}
```
