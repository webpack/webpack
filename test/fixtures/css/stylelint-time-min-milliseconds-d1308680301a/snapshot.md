## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] dimension[20,24|20,23|23,24]number whitespace[24,25] ident[25,29] comma[29,30] whitespace[30,31] ident[31,34] whitespace[34,35] dimension[35,39|35,37|37,39]integer whitespace[39,40] ident[40,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="transition" name[4,14] value[16,44]
      value[0]: Ident[16,19] value="foo"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,24] name="s" value=0.8 name[23,24] value[20,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,29] value="ease"
      value[5]: Comma[29,30] value=","
      value[6]: Whitespace[30,31] value=" "
      value[7]: Ident[31,34] value="bar"
      value[8]: Whitespace[34,35] value=" "
      value[9]: Dimension[35,39] name="ms" value=30 integer name[37,39] value[35,37]
      value[10]: Whitespace[39,40] value=" "
      value[11]: Ident[40,44] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    foo 0.8s ease,
    bar 30ms ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:foo.8s,bar 30ms}
```

## prints {"mode":"copy"}: code

```
a { transition: foo 0.8s ease, bar 30ms ease; }
```
