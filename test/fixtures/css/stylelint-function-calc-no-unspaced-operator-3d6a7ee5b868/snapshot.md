## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,21|18,19|19,21]integer delim[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] whitespace[27,28] function[28,33|28,32] dimension[33,36|33,34|34,36]integer delim[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="padding" name[4,11] value[13,42]
      value[0]: Function[13,27] name="calc" name[13,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Delim[21,22] value="+"
        value[2]: Whitespace[22,23] value=" "
        value[3]: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Function[28,42] name="calc" name[28,32]
        value[0]: Dimension[33,36] name="px" value=3 integer name[34,36] value[33,34]
        value[1]: Delim[36,37] value="+"
        value[2]: Whitespace[37,38] value=" "
        value[3]: Dimension[38,41] name="px" value=4 integer name[39,41] value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1px+ 2px) calc(3px+ 4px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(1px+ 2px)calc(3px+ 4px)}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1px+ 2px) calc(3px+ 4px); }
```
