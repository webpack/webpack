## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,21|17,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] number[24,25]integer right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="height" name[4,10] value[12,26]
      value: Function[12,26] name="calc" name[12,16]
        value[0]: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="/"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,25] value=2 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc(10px / 2);
}

```

## prints {"mode":"minify"}: code

```
a{height:5px}
```

## prints {"mode":"copy"}: code

```
a { height: calc(10px / 2); }
```
