## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] number[19,20]integer whitespace[20,21] number[21,22]integer whitespace[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="box-shadow" name[2,12] value[13,26]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Number[17,18] value=0 integer value[17,18]
      value[5]: Whitespace[18,19] value=" "
      value[6]: Number[19,20] value=0 integer value[19,20]
      value[7]: Whitespace[20,21] value=" "
      value[8]: Number[21,22] value=0 integer value[21,22]
      value[9]: Whitespace[22,23] value=" "
      value[10]: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 0 0 0 0 red;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 0 0 0 red}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 0 0 0 red}
```
