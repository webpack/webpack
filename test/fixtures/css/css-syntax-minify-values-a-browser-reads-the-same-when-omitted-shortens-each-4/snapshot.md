## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] percentage[22,24|22,23]integer percentage[24,26|24,25]integer comma[26,27] percentage[27,31|27,30]integer percentage[31,35|31,34]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="background-position" name[2,21] value[22,35]
      value[0]: Percentage[22,24] value=0 integer value[22,23]
      value[1]: Percentage[24,26] value=0 integer value[24,25]
      value[2]: Comma[26,27] value=","
      value[3]: Percentage[27,31] value=100 integer value[27,30]
      value[4]: Percentage[31,35] value=100 integer value[31,34]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    0% 0%,
    100% 100%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0%0%,100%100%}
```

## prints {"mode":"copy"}: code

```
a{background-position:0%0%,100%100%}
```
