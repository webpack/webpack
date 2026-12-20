## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] percentage[13,16|13,15]integer semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,16] name="opacity" name[4,11] value[13,16]
      value: Percentage[13,16] value=10 integer value[13,15]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 10%;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.1}
```

## prints {"mode":"copy"}: code

```
a { opacity: 10%; }
```
