## tokenizes: tokens

```
ident[0,3] hash[3,9|4,9]# colon[9,10] function[10,20|10,19] dimension[20,22|20,21|21,22]integer number[22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[26,29]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Hash[3,9] value="thing" id name[4,9]
    prelude[2]: Colon[9,10] value=":"
    prelude[3]: Function[10,25] name="nth-child" name[10,19]
      value[0]: Dimension[20,22] name="n" value=2 integer name[21,22] value[20,21]
      value[1]: Number[22,24] value=1 integer value[22,24]
    prelude[4]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
div#thing:nth-child(2n + 1) {
}

```

## prints {"mode":"copy"}: code

```
div#thing:nth-child(2n+1) { }
```
