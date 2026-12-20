## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] ident[16,21] comma[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] function[32,38|32,37] dimension[38,41|38,39|39,41]integer right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="margin" name[4,10] value[12,42]
      value[0]: Function[12,27] name="var" name[12,15]
        value[0]: Ident[16,21] value="--foo"
        value[1]: Comma[21,22] value=","
        value[2]: Whitespace[22,23] value=" "
        value[3]: Dimension[23,26] name="px" value=0 integer name[24,26] value[23,24]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,31] name="px" value=0 integer name[29,31] value[28,29]
      value[3]: Whitespace[31,32] value=" "
      value[4]: Function[32,42] name="--bar" name[32,37]
        value: Dimension[38,41] name="px" value=0 integer name[39,41] value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--foo, 0px) 0px --bar(0px);
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--foo,0px)0 --bar(0px)}
```

## prints {"mode":"copy"}: code

```
a { margin: var(--foo, 0px) 0px --bar(0px); }
```
