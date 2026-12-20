## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer whitespace[17,18] function[18,23|18,22] dimension[23,26|23,24|24,26]integer delim[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="padding" name[4,11] value[13,32]
      value[0]: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Function[18,32] name="calc" name[18,22]
        value[0]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
        value[1]: Delim[26,27] value="+"
        value[2]: Whitespace[27,28] value=" "
        value[3]: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 10px calc(1px+ 2px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:10px calc(1px+ 2px)}
```

## prints {"mode":"copy"}: code

```
a { padding: 10px calc(1px+ 2px); }
```
