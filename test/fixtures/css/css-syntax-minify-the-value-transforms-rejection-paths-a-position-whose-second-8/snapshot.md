## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] percentage[19,22|19,21]integer whitespace[22,23] percentage[23,26|23,25]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="transform-origin" name[2,18] value[19,26]
      value[0]: Percentage[19,22] value=50 integer value[19,21]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Percentage[23,26] value=50 integer value[23,25]
```

## prints {"mode":"beautify"}: code

```
a {
  transform-origin: 50% 50%;
}

```

## prints {"mode":"minify"}: code

```
a{transform-origin:50%}
```

## prints {"mode":"copy"}: code

```
a{transform-origin:50% 50%}
```
