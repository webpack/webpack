## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,15|13,14|14,15]integer whitespace[15,16] ident[16,20] whitespace[20,21] ident[21,26] comma[26,27] dimension[27,29|27,28|28,29]integer whitespace[29,30] ident[30,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="transition" name[2,12] value[13,37]
      value[0]: Dimension[13,15] name="s" value=1 integer name[14,15] value[13,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,20] value="ease"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,26] value="color"
      value[5]: Comma[26,27] value=","
      value[6]: Dimension[27,29] name="s" value=2 integer name[28,29] value[27,28]
      value[7]: Whitespace[29,30] value=" "
      value[8]: Ident[30,37] value="opacity"
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    1s ease color,
    2s opacity;
}

```

## prints {"mode":"minify"}: code

```
a{transition:color 1s,opacity 2s}
```

## prints {"mode":"copy"}: code

```
a{transition:1s ease color,2s opacity}
```
