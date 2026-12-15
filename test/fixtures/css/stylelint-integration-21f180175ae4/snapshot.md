## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] ident[16,21] whitespace[21,22] function[22,26|22,25] ident[26,31] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="border" name[4,10] value[12,32]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,21] value="solid"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Function[22,32] name="var" name[22,25]
        value: Ident[26,31] value="--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1px solid var(--bar);
}

```

## prints {"mode":"minify"}: code

```
a{border:1px solid var(--bar)}
```

## prints {"mode":"copy"}: code

```
a { border: 1px solid var(--bar); }
```
