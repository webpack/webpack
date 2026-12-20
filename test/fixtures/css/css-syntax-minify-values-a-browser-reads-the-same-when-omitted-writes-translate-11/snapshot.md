## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,17|12,16] dimension[17,20|17,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] percentage[23,25|23,24]integer right-parenthesis[25,26] whitespace[26,27] number[27,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="translate" name[2,11] value[12,28]
      value[0]: Function[12,26] name="calc" name[12,16]
        value[0]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="+"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Percentage[23,25] value=1 integer value[23,24]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  translate: calc(1px + 1%) 0;
}

```

## prints {"mode":"minify"}: code

```
a{translate:calc(1px + 1%)0}
```

## prints {"mode":"copy"}: code

```
a{translate:calc(1px + 1%) 0}
```
