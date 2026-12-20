## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer number[13,15]integer right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,16] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
      value[1]: Number[13,15] value=1 integer value[13,15]
    prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n + 1) {
}

```

## prints {"mode":"copy"}: code

```
:nth-child(2n+1) {}
```
