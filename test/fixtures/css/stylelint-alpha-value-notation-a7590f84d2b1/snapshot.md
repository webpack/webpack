## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] percentage[13,17|13,16]number whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="opacity" name[4,11] value[13,17]
      value: Percentage[13,17] value=0.3 value[13,16]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 0.3%;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.3%}
```

## prints {"mode":"copy"}: code

```
a { opacity: 0.3% }
```
