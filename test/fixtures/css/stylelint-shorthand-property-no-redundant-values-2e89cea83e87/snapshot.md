## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] delim[27,28] whitespace[28,29] function[29,33|29,32] ident[33,38] right-parenthesis[38,39] whitespace[39,40] function[40,44|40,43] ident[44,49] right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,50] name="border-radius" name[4,17] value[19,50]
      value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Delim[27,28] value="/"
      value[5]: Whitespace[28,29] value=" "
      value[6]: Function[29,39] name="var" name[29,32]
        value: Ident[33,38] value="--foo"
      value[7]: Whitespace[39,40] value=" "
      value[8]: Function[40,50] name="var" name[40,43]
        value: Ident[44,49] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1px 1px / var(--foo) var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1px 1px/var(--foo)var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { border-radius: 1px 1px / var(--foo) var(--foo); }
```
