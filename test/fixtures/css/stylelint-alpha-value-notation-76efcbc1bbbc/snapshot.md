## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] number[13,18]number whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="opacity" name[4,11] value[13,18]
      value: Number[13,18] value=0.003 value[13,18]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 0.003;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.003}
```

## prints {"mode":"copy"}: code

```
a { opacity: 0.003 }
```
