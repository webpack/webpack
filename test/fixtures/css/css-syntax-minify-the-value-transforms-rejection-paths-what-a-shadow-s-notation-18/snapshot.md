## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,18] whitespace[18,19] ident[19,24] whitespace[24,25] number[25,26]integer whitespace[26,27] number[27,28]integer whitespace[28,29] ident[29,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="box-shadow" name[2,12] value[13,41]
      value[0]: Ident[13,18] value="inset"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,24] value="inset"
      value[3]: Whitespace[24,25] value=" "
      value[4]: Number[25,26] value=0 integer value[25,26]
      value[5]: Whitespace[26,27] value=" "
      value[6]: Number[27,28] value=0 integer value[27,28]
      value[7]: Whitespace[28,29] value=" "
      value[8]: Ident[29,41] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: inset inset 0 0 currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:inset inset 0 0 currentcolor}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:inset inset 0 0 currentcolor}
```
