## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] ident[17,23] semicolon[23,24] ident[24,44] colon[44,45] ident[45,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="animation" name[2,11] value[12,23]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,23] value="paused"
    declarations[1]: Declaration[24,52] name="animation-play-state" name[24,44] value[45,52]
      value: Ident[45,52] value="running"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s paused;
  animation-play-state: running;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s paused;animation-play-state:running}
```
