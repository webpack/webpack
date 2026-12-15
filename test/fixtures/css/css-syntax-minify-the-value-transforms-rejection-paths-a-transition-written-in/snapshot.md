## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,15|13,14|14,15]integer whitespace[15,16] dimension[16,18|16,17|17,18]integer whitespace[18,19] ident[19,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="transition" name[2,12] value[13,26]
      value[0]: Dimension[13,15] name="s" value=2 integer name[14,15] value[13,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Dimension[16,18] name="s" value=1 integer name[17,18] value[16,17]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Ident[19,26] value="opacity"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: 2s 1s opacity;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 2s 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:2s 1s opacity}
```
