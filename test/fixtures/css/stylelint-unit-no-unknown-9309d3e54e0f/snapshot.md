## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,22|17,19|19,22]integer whitespace[22,23] delim[23,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="margin" name[4,10] value[12,30]
      value: Function[12,30] name="calc" name[12,16]
        value[0]: Dimension[17,22] name="pix" value=13 integer name[19,22] value[17,19]
        value[1]: Whitespace[22,23] value=" "
        value[2]: Delim[23,24] value="+"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Dimension[25,29] name="px" value=10 integer name[27,29] value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(13pix + 10px);
}

```

## prints {"mode":"minify"}: code

```
a{margin:calc(13pix + 10px)}
```

## prints {"mode":"copy"}: code

```
a { margin: calc(13pix + 10px); }
```
