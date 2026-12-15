## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,22|12,21] function[22,32|22,31] ident[32,43] comma[43,44] whitespace[44,45] ident[45,49] right-parenthesis[49,50] comma[50,51] whitespace[51,52] ident[52,56] whitespace[56,57] delim[57,58] whitespace[58,59] dimension[59,63|59,60|60,63]integer right-parenthesis[63,64] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,64] name="height" name[4,10] value[12,64]
      value: Function[12,64] name="calc-size" name[12,21]
        value[0]: Function[22,50] name="calc-size" name[22,31]
          value[0]: Ident[32,43] value="max-content"
          value[1]: Comma[43,44] value=","
          value[2]: Whitespace[44,45] value=" "
          value[3]: Ident[45,49] value="size"
        value[1]: Comma[50,51] value=","
        value[2]: Whitespace[51,52] value=" "
        value[3]: Ident[52,56] value="size"
        value[4]: Whitespace[56,57] value=" "
        value[5]: Delim[57,58] value="+"
        value[6]: Whitespace[58,59] value=" "
        value[7]: Dimension[59,63] name="rem" value=2 integer name[60,63] value[59,60]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc-size(calc-size(max-content, size), size + 2rem);
}

```

## prints {"mode":"minify"}: code

```
a{height:calc-size(calc-size(max-content,size),size + 2rem)}
```

## prints {"mode":"copy"}: code

```
a { height: calc-size(calc-size(max-content, size), size + 2rem); }
```
