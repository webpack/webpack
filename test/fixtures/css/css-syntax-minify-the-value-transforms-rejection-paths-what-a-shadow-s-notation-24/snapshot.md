## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,18] whitespace[18,19] number[19,20]integer whitespace[20,21] number[21,22]integer whitespace[22,23] number[23,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer hash[28,37|29,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="box-shadow" name[2,12] value[13,37]
      value[0]: Ident[13,18] value="inset"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Number[19,20] value=0 integer value[19,20]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Number[21,22] value=0 integer value[21,22]
      value[5]: Whitespace[22,23] value=" "
      value[6]: Number[23,24] value=0 integer value[23,24]
      value[7]: Whitespace[24,25] value=" "
      value[8]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
      value[9]: Hash[28,37] value="0000000d" name[29,37]
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: inset 0 0 0 1px#0000000d;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:inset 0 0 0 1px#0000000d}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:inset 0 0 0 1px#0000000d}
```
