## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] number[12,13]integer whitespace[13,14] ident[14,16] whitespace[16,17] ident[17,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,19] name="nth-child" name[2,11]
      value[0]: Number[12,13] value=0 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,16] value="of"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,18] value="a"
    prelude[3]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a:nth-child(0 of a) {
}

```

## prints {"mode":"copy"}: code

```
a:nth-child(0 of a) {}
```
