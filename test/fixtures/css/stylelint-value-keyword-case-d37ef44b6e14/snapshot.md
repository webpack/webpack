## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,17|15,16|16,17]integer whitespace[17,18] ident[18,24] whitespace[24,25] dimension[25,27|25,26|26,27]integer whitespace[27,28] ident[28,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="animation" name[4,13] value[15,42]
      value[0]: Dimension[15,17] name="s" value=3 integer name[16,17] value[15,16]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,24] value="LINEAR"
      value[3]: Whitespace[24,25] value=" "
      value[4]: Dimension[25,27] name="s" value=1 integer name[26,27] value[25,26]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Ident[28,42] value="aNiMaTiOn-NaMe"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 3s linear 1s aNiMaTiOn-NaMe;
}

```

## prints {"mode":"minify"}: code

```
a{animation:3s LINEAR 1s aNiMaTiOn-NaMe}
```

## prints {"mode":"copy"}: code

```
a { animation: 3s LINEAR 1s aNiMaTiOn-NaMe; }
```
