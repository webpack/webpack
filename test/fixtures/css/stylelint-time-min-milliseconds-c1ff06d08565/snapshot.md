## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] dimension[20,26|20,25|25,26]number whitespace[26,27] ident[27,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="TRANSITION" name[4,14] value[16,33]
      value[0]: Ident[16,19] value="foo"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,26] name="s" value=0.008 name[25,26] value[20,25]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Ident[27,33] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: foo 0.008s linear;
}

```

## prints {"mode":"minify"}: code

```
a{transition:foo 8ms linear}
```

## prints {"mode":"copy"}: code

```
a { TRANSITION: foo 0.008s linear; }
```
