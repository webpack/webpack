## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,20|17,18|18,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] whitespace[27,28] function[28,33|28,32] dimension[33,36|33,34|34,36]integer whitespace[36,37] delim[37,38] whitespace[38,39] dimension[39,42|39,40|40,42]integer right-parenthesis[42,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="margin" name[4,10] value[12,43]
      value[0]: Function[12,27] name="calc" name[12,16]
        value[0]: Dimension[17,20] name="px" value=2 integer name[18,20] value[17,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="+"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Function[28,43] name="calc" name[28,32]
        value[0]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
        value[1]: Whitespace[36,37] value=" "
        value[2]: Delim[37,38] value="+"
        value[3]: Whitespace[38,39] value=" "
        value[4]: Dimension[39,42] name="px" value=1 integer name[40,42] value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(2px + 1px) calc(1px + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{margin:3px 2px}
```

## prints {"mode":"copy"}: code

```
a { margin: calc(2px + 1px) calc(1px + 1px); }
```
