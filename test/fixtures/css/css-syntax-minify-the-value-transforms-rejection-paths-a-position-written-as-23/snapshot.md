## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,25] whitespace[25,26] percentage[26,29|26,28]integer right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="background-position" name[2,21] value[22,29]
      value[0]: Ident[22,25] value="top"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Percentage[26,29] value=50 integer value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: top 50%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:top 50%}
```

## prints {"mode":"copy"}: code

```
a{background-position:top 50%}
```
