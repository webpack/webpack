## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] number[19,20]integer whitespace[20,21] ident[21,24] comma[24,25] string[25,28|26,27] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="box-shadow" name[2,12] value[13,28]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Number[17,18] value=0 integer value[17,18]
      value[5]: Whitespace[18,19] value=" "
      value[6]: Number[19,20] value=0 integer value[19,20]
      value[7]: Whitespace[20,21] value=" "
      value[8]: Ident[21,24] value="red"
      value[9]: Comma[24,25] value=","
      value[10]: String[25,28] value="a" value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow:
    0 0 0 0 red,
    "a";
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 0 0 red,"a"}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 0 0 red,"a"}
```
