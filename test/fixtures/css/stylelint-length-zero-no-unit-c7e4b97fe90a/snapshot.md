## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] ident[16,21] comma[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="margin" name[4,10] value[12,27]
      value: Function[12,27] name="var" name[12,15]
        value[0]: Ident[16,21] value="--foo"
        value[1]: Comma[21,22] value=","
        value[2]: Whitespace[22,23] value=" "
        value[3]: Dimension[23,26] name="px" value=0 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--foo, 0px);
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--foo,0px)}
```

## prints {"mode":"copy"}: code

```
a { margin: var(--foo, 0px); }
```
