## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,28|22,27|27,28]number semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="transition-delay" name[4,20] value[22,28]
      value: Dimension[22,28] name="S" value=0.006 name[27,28] value[22,27]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-delay: 0.006s;
}

```

## prints {"mode":"minify"}: code

```
a{transition-delay:6ms}
```

## prints {"mode":"copy"}: code

```
a { transition-delay: 0.006S; }
```
