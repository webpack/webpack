## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] dimension[12,17|12,14|14,17]integer right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,18] name="nth-child" name[2,11]
      value: Dimension[12,17] name="n-0" value=0 integer name[14,17] value[12,14]
    prelude[3]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(-0n-0) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(-0n-0) {}
```
