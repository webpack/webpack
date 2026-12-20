## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,22|12,21] ident[22,25] comma[25,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] number[34,37]number right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="height" name[4,10] value[12,38]
      value: Function[12,38] name="calc-size" name[12,21]
        value[0]: Ident[22,25] value="foo"
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Dimension[27,31] name="px" value=10 integer name[29,31] value[27,29]
        value[4]: Whitespace[31,32] value=" "
        value[5]: Delim[32,33] value="*"
        value[6]: Whitespace[33,34] value=" "
        value[7]: Number[34,37] value=1.5 value[34,37]
```

## prints {"mode":"beautify"}: code

```
a {
  height: calc-size(foo, 10px * 1.5);
}

```

## prints {"mode":"minify"}: code

```
a{height:calc-size(foo,15px)}
```

## prints {"mode":"copy"}: code

```
a { height: calc-size(foo, 10px * 1.5); }
```
