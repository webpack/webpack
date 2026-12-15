## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,14|12,13|13,14]integer whitespace[14,15] ident[15,16] comma[16,17] dimension[17,19|17,18|18,19]integer whitespace[19,20] dimension[20,22|20,21|21,22]integer whitespace[22,23] ident[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="animation" name[2,11] value[12,24]
      value[0]: Dimension[12,14] name="s" value=1 integer name[13,14] value[12,13]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,16] value="x"
      value[3]: Comma[16,17] value=","
      value[4]: Dimension[17,19] name="s" value=2 integer name[18,19] value[17,18]
      value[5]: Whitespace[19,20] value=" "
      value[6]: Dimension[20,22] name="s" value=0 integer name[21,22] value[20,21]
      value[7]: Whitespace[22,23] value=" "
      value[8]: Ident[23,24] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  animation:
    1s x,
    2s 0s y;
}

```

## prints {"mode":"minify"}: code

```
a{animation:1s x,2s y}
```

## prints {"mode":"copy"}: code

```
a{animation:1s x,2s 0s y}
```
