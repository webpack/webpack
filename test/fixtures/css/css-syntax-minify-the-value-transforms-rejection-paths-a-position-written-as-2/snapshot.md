## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] percentage[22,25|22,24]integer whitespace[25,26] percentage[26,28|26,27]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="background-position" name[2,21] value[22,28]
      value[0]: Percentage[22,25] value=50 integer value[22,24]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Percentage[26,28] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 50% 0%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:top}
```

## prints {"mode":"copy"}: code

```
a{background-position:50% 0%}
```
