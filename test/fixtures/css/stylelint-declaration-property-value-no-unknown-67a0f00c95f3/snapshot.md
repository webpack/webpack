## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,22|12,21] ident[22,33] comma[33,34] whitespace[34,35] ident[35,39] whitespace[39,40] delim[40,41] whitespace[41,42] dimension[42,46|42,43|43,46]integer right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="height" name[4,10] value[12,47]
      value: Function[12,47] name="calc-size" name[12,21]
        value[0]: Ident[22,33] value="max-content"
        value[1]: Comma[33,34] value=","
        value[2]: Whitespace[34,35] value=" "
        value[3]: Ident[35,39] value="size"
        value[4]: Whitespace[39,40] value=" "
        value[5]: Delim[40,41] value="+"
        value[6]: Whitespace[41,42] value=" "
        value[7]: Dimension[42,46] name="rem" value=2 integer name[43,46] value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc-size(max-content, size + 2rem);
}

```

## prints {"mode":"minify"}: code

```
a{height:calc-size(max-content,size + 2rem)}
```

## prints {"mode":"copy"}: code

```
a { height: calc-size(max-content, size + 2rem); }
```
