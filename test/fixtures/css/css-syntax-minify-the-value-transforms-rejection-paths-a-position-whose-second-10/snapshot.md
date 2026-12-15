## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,24] whitespace[24,25] percentage[25,28|25,27]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="transform-origin" name[2,18] value[19,28]
      value[0]: Ident[19,24] value="right"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Percentage[25,28] value=50 integer value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  transform-origin: right 50%;
}

```

## prints {"mode":"minify"}: code

```
a{transform-origin:100%}
```

## prints {"mode":"copy"}: code

```
a{transform-origin:right 50%}
```
