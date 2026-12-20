## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,20|17,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] number[23,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="height" name[4,10] value[12,25]
      value: Function[12,25] name="calc" name[12,16]
        value[0]: Dimension[17,20] name="px" value=2 integer name[18,20] value[17,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="-"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Number[23,24] value=2 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc(2px - 2);
}

```

## prints {"mode":"minify"}: code

```
a{height:calc(2px - 2)}
```

## prints {"mode":"copy"}: code

```
a { height: calc(2px - 2); }
```
