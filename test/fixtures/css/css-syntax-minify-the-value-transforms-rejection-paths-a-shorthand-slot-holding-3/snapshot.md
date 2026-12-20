## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] ident[17,21] whitespace[21,22] ident[22,28] whitespace[28,29] ident[29,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="animation" name[2,11] value[12,36]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=2 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,21] value="ease"
      value[5]: Whitespace[21,22] value=" "
      value[6]: Ident[22,28] value="normal"
      value[7]: Whitespace[28,29] value=" "
      value[8]: Ident[29,36] value="running"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 2s ease normal running;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 2s}
```

## prints {"mode":"copy"}: code

```
a{animation:x 2s ease normal running}
```
