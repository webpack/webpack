## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,22|13,21] dimension[22,26|22,24|24,26]integer delim[26,27] whitespace[27,28] dimension[28,32|28,30|30,32]integer right-parenthesis[32,33] whitespace[33,34] function[34,43|34,42] dimension[43,47|43,45|45,47]integer delim[47,48] whitespace[48,49] dimension[49,53|49,51|51,53]integer right-parenthesis[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,54] name="padding" name[4,11] value[13,54]
      value[0]: Function[13,33] name="rem-calc" name[13,21]
        value[0]: Dimension[22,26] name="px" value=10 integer name[24,26] value[22,24]
        value[1]: Delim[26,27] value="+"
        value[2]: Whitespace[27,28] value=" "
        value[3]: Dimension[28,32] name="px" value=10 integer name[30,32] value[28,30]
      value[1]: Whitespace[33,34] value=" "
      value[2]: Function[34,54] name="rem-calc" name[34,42]
        value[0]: Dimension[43,47] name="px" value=10 integer name[45,47] value[43,45]
        value[1]: Delim[47,48] value="+"
        value[2]: Whitespace[48,49] value=" "
        value[3]: Dimension[49,53] name="px" value=10 integer name[51,53] value[49,51]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: rem-calc(10px+ 10px) rem-calc(10px+ 10px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:rem-calc(10px+ 10px)}
```

## prints {"mode":"copy"}: code

```
a { padding: rem-calc(10px+ 10px) rem-calc(10px+ 10px); }
```
