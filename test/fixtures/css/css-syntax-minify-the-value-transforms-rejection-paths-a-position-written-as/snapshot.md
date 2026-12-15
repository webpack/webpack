## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] percentage[22,26|22,25]integer whitespace[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="background-position" name[2,21] value[22,30]
      value[0]: Percentage[22,26] value=100 integer value[22,25]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,30] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 100% top;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:100%0%}
```

## prints {"mode":"copy"}: code

```
a{background-position:100% top}
```
