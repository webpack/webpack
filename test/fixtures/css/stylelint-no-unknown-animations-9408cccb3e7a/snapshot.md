## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,17|15,16|16,17]integer whitespace[17,18] ident[18,24] whitespace[24,25] dimension[25,27|25,26|26,27]integer whitespace[27,28] ident[28,36] whitespace[36,37] ident[37,46] whitespace[46,47] ident[47,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,54] name="animation" name[4,13] value[15,54]
      value[0]: Dimension[15,17] name="s" value=2 integer name[16,17] value[15,16]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,24] value="linear"
      value[3]: Whitespace[24,25] value=" "
      value[4]: Dimension[25,27] name="s" value=0 integer name[26,27] value[25,26]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Ident[28,36] value="infinite"
      value[7]: Whitespace[36,37] value=" "
      value[8]: Ident[37,46] value="alternate"
      value[9]: Whitespace[46,47] value=" "
      value[10]: Ident[47,54] value="initial"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 2s linear 0s infinite alternate initial;
}

```

## prints {"mode":"minify"}: code

```
a{animation:2s linear infinite alternate initial}
```

## prints {"mode":"copy"}: code

```
a { animation: 2s linear 0s infinite alternate initial; }
```
