## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,24|19,23|23,24]number whitespace[24,25] ident[25,29] whitespace[29,30] dimension[30,34|30,33|33,34]number comma[34,35] whitespace[35,36] ident[36,39] whitespace[39,40] dimension[40,44|40,42|42,44]integer whitespace[44,45] ident[45,49] whitespace[49,50] dimension[50,55|50,54|54,55]number semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,55] name="animation" name[4,13] value[15,55]
      value[0]: Ident[15,18] value="foo"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,24] name="s" value=0.01 name[23,24] value[19,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,29] value="ease"
      value[5]: Whitespace[29,30] value=" "
      value[6]: Dimension[30,34] name="s" value=0.8 name[33,34] value[30,33]
      value[7]: Comma[34,35] value=","
      value[8]: Whitespace[35,36] value=" "
      value[9]: Ident[36,39] value="bar"
      value[10]: Whitespace[39,40] value=" "
      value[11]: Dimension[40,44] name="ms" value=20 integer name[42,44] value[40,42]
      value[12]: Whitespace[44,45] value=" "
      value[13]: Ident[45,49] value="ease"
      value[14]: Whitespace[49,50] value=" "
      value[15]: Dimension[50,55] name="s" value=0.01 name[54,55] value[50,54]
```

## prints {"mode":"beautify"}: code

```
a {
  animation:
    foo 0.01s ease 0.8s,
    bar 20ms ease 0.01s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:foo.01s.8s,bar 20ms.01s}
```

## prints {"mode":"copy"}: code

```
a { animation: foo 0.01s ease 0.8s, bar 20ms ease 0.01s; }
```
