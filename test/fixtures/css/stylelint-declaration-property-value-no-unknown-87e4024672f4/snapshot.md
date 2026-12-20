## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,20|16,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] number[23,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] number[27,28]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="width" name[4,9] value[11,29]
      value: Function[11,29] name="calc" name[11,15]
        value[0]: Dimension[16,20] name="px" value=10 integer name[18,20] value[16,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="*"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Number[23,24] value=2 integer value[23,24]
        value[5]: Whitespace[24,25] value=" "
        value[6]: Delim[25,26] value="/"
        value[7]: Whitespace[26,27] value=" "
        value[8]: Number[27,28] value=2 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(10px * 2 / 2);
}

```

## prints {"mode":"minify"}: code

```
a{width:10px}
```

## prints {"mode":"copy"}: code

```
a { width: calc(10px * 2 / 2); }
```
