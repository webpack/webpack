## tokenizes: tokens

```
ident[0,3] whitespace[3,4] colon[4,5] function[5,15|5,14] number[15,16]integer whitespace[16,17] ident[17,19] whitespace[19,20] delim[20,21] ident[21,27] right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[29,32]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,28] name="nth-child" name[5,14]
      value[0]: Number[15,16] value=2 integer value[15,16]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,19] value="of"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Delim[20,21] value="."
      value[5]: Ident[21,27] value="widget"
    prelude[4]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
div :nth-child(2 of .widget) {
}

```

## prints {"mode":"copy"}: code

```
div :nth-child(2 of .widget) { }
```
