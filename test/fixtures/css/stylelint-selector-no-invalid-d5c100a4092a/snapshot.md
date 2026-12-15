## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer whitespace[13,14] ident[14,16] whitespace[16,17] delim[17,18] ident[18,21] right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,22] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,16] value="of"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Delim[17,18] value="."
      value[5]: Ident[18,21] value="foo"
    prelude[2]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n of .foo) {
}

```

## prints {"mode":"copy"}: code

```
:nth-child(2n of .foo) {}
```
