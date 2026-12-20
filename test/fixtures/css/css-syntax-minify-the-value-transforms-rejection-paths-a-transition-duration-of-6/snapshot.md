## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,23] whitespace[23,24] dimension[24,26|24,25|25,26]integer whitespace[26,27] dimension[27,29|27,28|28,29]integer right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="transition" name[2,12] value[13,29]
      value[0]: Ident[13,23] value="visibility"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Dimension[24,26] name="s" value=0 integer name[25,26] value[24,25]
      value[3]: Whitespace[26,27] value=" "
      value[4]: Dimension[27,29] name="s" value=2 integer name[28,29] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: visibility 0s 2s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:visibility 0s 2s}
```

## prints {"mode":"copy"}: code

```
a{transition:visibility 0s 2s}
```
