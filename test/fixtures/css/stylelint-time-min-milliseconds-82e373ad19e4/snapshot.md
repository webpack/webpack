## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] dimension[20,24|20,23|23,24]number whitespace[24,25] ident[25,29] whitespace[29,30] dimension[30,35|30,33|33,35]integer comma[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] dimension[41,45|41,44|44,45]number whitespace[45,46] ident[46,50] whitespace[50,51] dimension[51,55|51,53|53,55]integer semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,55] name="transition" name[4,14] value[16,55]
      value[0]: Ident[16,19] value="foo"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,24] name="s" value=0.8 name[23,24] value[20,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,29] value="ease"
      value[5]: Whitespace[29,30] value=" "
      value[6]: Dimension[30,35] name="ms" value=200 integer name[33,35] value[30,33]
      value[7]: Comma[35,36] value=","
      value[8]: Whitespace[36,37] value=" "
      value[9]: Ident[37,40] value="bar"
      value[10]: Whitespace[40,41] value=" "
      value[11]: Dimension[41,45] name="s" value=0.8 name[44,45] value[41,44]
      value[12]: Whitespace[45,46] value=" "
      value[13]: Ident[46,50] value="ease"
      value[14]: Whitespace[50,51] value=" "
      value[15]: Dimension[51,55] name="ms" value=20 integer name[53,55] value[51,53]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    foo 0.8s ease 200ms,
    bar 0.8s ease 20ms;
}

```

## prints {"mode":"minify"}: code

```
a{transition:foo.8s.2s,bar.8s 20ms}
```

## prints {"mode":"copy"}: code

```
a { transition: foo 0.8s ease 200ms, bar 0.8s ease 20ms; }
```
