## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,17|14,16|16,17]number whitespace[17,18] ident[18,26] whitespace[26,27] ident[27,36] semicolon[36,37] ident[37,52] colon[52,53] dimension[53,57|53,56|56,57]number right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[1,58]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,36] name="animation" name[2,11] value[12,36]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,17] name="s" value=0.8 name[16,17] value[14,16]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Ident[18,26] value="infinite"
      value[5]: Whitespace[26,27] value=" "
      value[6]: Ident[27,36] value="alternate"
    declarations[1]: Declaration[37,57] name="animation-delay" name[37,52] value[53,57]
      value: Dimension[53,57] name="s" value=-0.2 name[56,57] value[53,56]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 0.8s infinite alternate;
  animation-delay: -0.2s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x.8s infinite alternate -.2s}
```

## prints {"mode":"copy"}: code

```
a{animation:x .8s infinite alternate;animation-delay:-.2s}
```
