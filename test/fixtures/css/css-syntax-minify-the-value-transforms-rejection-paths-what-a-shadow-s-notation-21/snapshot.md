## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] comma[13,14] number[14,15]integer whitespace[15,16] number[16,17]integer whitespace[17,18] number[18,19]integer whitespace[19,20] number[20,21]integer whitespace[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="box-shadow" name[2,12] value[13,25]
      value[0]: Comma[13,14] value=","
      value[1]: Number[14,15] value=0 integer value[14,15]
      value[2]: Whitespace[15,16] value=" "
      value[3]: Number[16,17] value=0 integer value[16,17]
      value[4]: Whitespace[17,18] value=" "
      value[5]: Number[18,19] value=0 integer value[18,19]
      value[6]: Whitespace[19,20] value=" "
      value[7]: Number[20,21] value=0 integer value[20,21]
      value[8]: Whitespace[21,22] value=" "
      value[9]: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: , 0 0 0 0 red;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:,0 0 0 0 red}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:,0 0 0 0 red}
```
