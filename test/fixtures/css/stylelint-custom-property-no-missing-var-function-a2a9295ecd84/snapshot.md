## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] function[33,38|33,37] function[38,42|38,41] ident[42,47] right-parenthesis[47,48] whitespace[48,49] delim[49,50] whitespace[50,51] ident[51,56] right-parenthesis[56,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: QualifiedRule[0,21] block[6,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,18] name="--bar" name[8,13] value[15,18]
      value: Dimension[15,18] name="px" value=0 integer name[16,18] value[15,16]
  rules[1]: QualifiedRule[22,60] block[24,60]
    prelude[0]: Ident[22,23] value="a"
    prelude[1]: Whitespace[23,24] value=" "
    declarations: Declaration[26,57] name="color" name[26,31] value[33,57]
      value: Function[33,57] name="calc" name[33,37]
        value[0]: Function[38,48] name="var" name[38,41]
          value: Ident[42,47] value="--foo"
        value[1]: Whitespace[48,49] value=" "
        value[2]: Delim[49,50] value="+"
        value[3]: Whitespace[50,51] value=" "
        value[4]: Ident[51,56] value="--bar"
```

## prints {"mode":"beautify"}: code

```
:root {
  --bar: 0px;
}
a {
  color: calc(var(--foo) + --bar);
}

```

## prints {"mode":"minify"}: code

```
:root{--bar:0px}a{color:calc(var(--foo) + --bar)}
```

## prints {"mode":"copy"}: code

```
:root { --bar: 0px; } a { color: calc(var(--foo) + --bar); }
```
