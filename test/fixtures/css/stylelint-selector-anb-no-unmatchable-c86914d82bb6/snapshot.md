## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] dimension[12,15|12,14|14,15]integer right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,16] name="nth-child" name[2,11]
      value: Dimension[12,15] name="n" value=0 integer name[14,15] value[12,14]
    prelude[3]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(-0n) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(-0n) {}
```
