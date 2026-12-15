## tokenizes: tokens

```
ident[0,1] whitespace[1,2] colon[2,3] function[3,6|3,5] ident[6,7] comma[7,8] whitespace[8,9] left-square-bracket[9,10] ident[10,19] right-square-bracket[19,20] right-parenthesis[20,21] colon[21,22] function[22,25|22,24] ident[25,26] comma[26,27] whitespace[27,28] delim[28,29] ident[29,34] right-parenthesis[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[38,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,21] name="is" name[3,5]
      value[0]: Ident[6,7] value="a"
      value[1]: Comma[7,8] value=","
      value[2]: Whitespace[8,9] value=" "
      value[3]: SimpleBlock[9,20] value="["
        value: Ident[10,19] value="attribute"
    prelude[4]: Colon[21,22] value=":"
    prelude[5]: Function[22,35] name="is" name[22,24]
      value[0]: Ident[25,26] value="b"
      value[1]: Comma[26,27] value=","
      value[2]: Whitespace[27,28] value=" "
      value[3]: Delim[28,29] value="."
      value[4]: Ident[29,34] value="class"
    prelude[6]: Whitespace[35,36] value=" "
    prelude[7]: Ident[36,37] value="a"
    prelude[8]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
a :is(a, [attribute]):is(b, .class) a {
}

```

## prints {"mode":"copy"}: code

```
a :is(a, [attribute]):is(b, .class) a {}
```
