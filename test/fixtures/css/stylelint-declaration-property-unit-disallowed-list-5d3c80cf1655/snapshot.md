## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,21|17,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="margin" name[4,10] value[12,29]
      value: Function[12,29] name="calc" name[12,16]
        value[0]: Dimension[17,21] name="vh" value=10 integer name[19,21] value[17,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="-"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Dimension[24,28] name="em" value=10 integer name[26,28] value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(10vh - 10em);
}

```

## prints {"mode":"minify"}: code

```
a{margin:calc(10vh - 10em)}
```

## prints {"mode":"copy"}: code

```
a { margin: calc(10vh - 10em); }
```
