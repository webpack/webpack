## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] whitespace[26,27] percentage[27,30|27,29]integer right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="background-position" name[2,21] value[22,30]
      value[0]: Ident[22,26] value="left"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Percentage[27,30] value=50 integer value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: left 50%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0%}
```

## prints {"mode":"copy"}: code

```
a{background-position:left 50%}
```
