## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,11|7,10] ident[11,20] colon[20,21] whitespace[21,22] dimension[22,27|22,25|25,27]integer right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[29,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,28] name="not" name[7,10]
      value[0]: Ident[11,20] value="min-width"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Dimension[22,27] name="px" value=100 integer name[25,27] value[22,25]
    prelude[2]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@media not(min-width: 100px) {
}

```

## prints {"mode":"copy"}: code

```
@media not(min-width: 100px) {}
```
