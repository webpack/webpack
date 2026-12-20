## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] percentage[13,16|13,15]integer whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="opacity" name[4,11] value[13,16]
      value: Percentage[13,16] value=14 integer value[13,15]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 14%;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:14%}
```

## prints {"mode":"copy"}: code

```
a { opacity: 14% }
```
