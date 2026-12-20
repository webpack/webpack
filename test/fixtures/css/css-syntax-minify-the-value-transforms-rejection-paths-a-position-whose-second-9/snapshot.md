## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,25] whitespace[25,26] percentage[26,29|26,28]integer right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="transform-origin" name[2,18] value[19,29]
      value[0]: Ident[19,25] value="center"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Percentage[26,29] value=50 integer value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  transform-origin: center 50%;
}

```

## prints {"mode":"minify"}: code

```
a{transform-origin:50%}
```

## prints {"mode":"copy"}: code

```
a{transform-origin:center 50%}
```
