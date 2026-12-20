## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,23] whitespace[23,24] dimension[24,26|24,25|25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="transition" name[2,12] value[13,26]
      value[0]: Ident[13,23] value="visibility"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Dimension[24,26] name="s" value=0 integer name[25,26] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: visibility 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:visibility}
```

## prints {"mode":"copy"}: code

```
a{transition:visibility 0s}
```
