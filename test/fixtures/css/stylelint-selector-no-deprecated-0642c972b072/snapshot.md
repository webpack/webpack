## tokenizes: tokens

```
colon[0,1] function[1,13|1,12] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] colon[18,19] function[19,28|19,27] right-parenthesis[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: QualifiedRule[0,17] block[15,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,14] name="-webkit-any" name[1,12]
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[18,32] block[30,32]
    prelude[0]: Colon[18,19] value=":"
    prelude[1]: Function[19,29] name="-moz-any" name[19,27]
    prelude[2]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
:-webkit-any() {
}
:-moz-any() {
}

```

## prints {"mode":"copy"}: code

```
:-webkit-any() {}
:-moz-any() {}
```
