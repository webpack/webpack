## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer whitespace[17,18] function[18,23|18,22] dimension[23,26|23,24|24,26]integer whitespace[26,27] delim[27,28] whitespace[28,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="padding" name[4,11] value[13,34]
      value[0]: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Function[18,34] name="calc" name[18,22]
        value[0]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
        value[1]: Whitespace[26,27] value=" "
        value[2]: Delim[27,28] value="+"
        value[3]: Whitespace[28,30] value="  "
        value[4]: Dimension[30,33] name="px" value=2 integer name[31,33] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 10px calc(1px + 2px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:10px 3px}
```

## prints {"mode":"copy"}: code

```
a { padding: 10px calc(1px +  2px); }
```
