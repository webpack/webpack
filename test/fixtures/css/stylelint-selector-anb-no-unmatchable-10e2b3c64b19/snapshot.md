## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] dimension[12,14|12,13|13,14]integer right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,15] name="nth-child" name[2,11]
      value: Dimension[12,14] name="n" value=0 integer name[13,14] value[12,13]
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(0n) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(0n) {}
```
