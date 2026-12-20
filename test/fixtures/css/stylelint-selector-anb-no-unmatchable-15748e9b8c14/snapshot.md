## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,13]integer right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="nth-child" name[2,11]
      value: Number[12,13] value=0 integer value[12,13]
    prelude[3]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(0) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(0) {}
```
