## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] dimension[20,24|20,23|23,24]number comma[24,25] whitespace[25,26] ident[26,29] whitespace[29,30] dimension[30,34|30,33|33,34]number semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="transition" name[4,14] value[16,34]
      value[0]: Ident[16,19] value="foo"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,24] name="s" value=0.8 name[23,24] value[20,23]
      value[3]: Comma[24,25] value=","
      value[4]: Whitespace[25,26] value=" "
      value[5]: Ident[26,29] value="bar"
      value[6]: Whitespace[29,30] value=" "
      value[7]: Dimension[30,34] name="s" value=0.8 name[33,34] value[30,33]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    foo 0.8s,
    bar 0.8s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:foo.8s,bar.8s}
```

## prints {"mode":"copy"}: code

```
a { transition: foo 0.8s, bar 0.8s; }
```
