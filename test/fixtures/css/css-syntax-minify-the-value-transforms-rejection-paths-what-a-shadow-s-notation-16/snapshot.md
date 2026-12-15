## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] ident[17,20] whitespace[20,21] number[21,22]integer whitespace[22,23] number[23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="box-shadow" name[2,12] value[13,24]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,20] value="red"
      value[5]: Whitespace[20,21] value=" "
      value[6]: Number[21,22] value=0 integer value[21,22]
      value[7]: Whitespace[22,23] value=" "
      value[8]: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 0 red 0 0;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 red 0 0}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 red 0 0}
```
