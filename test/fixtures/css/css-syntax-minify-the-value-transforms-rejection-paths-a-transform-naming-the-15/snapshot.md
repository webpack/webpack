## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] percentage[22,26|22,25]integer comma[26,27] percentage[27,29|27,28]integer right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="transform" name[2,11] value[12,30]
      value: Function[12,30] name="translate" name[12,21]
        value[0]: Percentage[22,26] value=100 integer value[22,25]
        value[1]: Comma[26,27] value=","
        value[2]: Percentage[27,29] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(100%, 0%);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(100%)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(100%,0%)}
```
