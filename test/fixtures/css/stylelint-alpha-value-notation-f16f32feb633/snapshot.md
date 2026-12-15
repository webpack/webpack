## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] comment[13,24|15,22|13,15]/* number[24,27]number whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="OPACITY" name[4,11] value[24,27]
      value: Number[24,27] value=0.1 value[24,27]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: /*comment*/ 0.1;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.1}
```

## prints {"mode":"copy"}: code

```
a { OPACITY: /*comment*/0.1 }
```
