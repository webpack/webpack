## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] number[19,20]integer whitespace[20,21] hash[21,30|22,30] whitespace[30,31] ident[31,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="box-shadow" name[2,12] value[13,36]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Number[17,18] value=0 integer value[17,18]
      value[5]: Whitespace[18,19] value=" "
      value[6]: Number[19,20] value=0 integer value[19,20]
      value[7]: Whitespace[20,21] value=" "
      value[8]: Hash[21,30] value="22242626" name[22,30]
      value[9]: Whitespace[30,31] value=" "
      value[10]: Ident[31,36] value="inset"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 0 0 0 #22242626 inset;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:inset 0 0#22242626}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 0 0 #22242626 inset}
```
