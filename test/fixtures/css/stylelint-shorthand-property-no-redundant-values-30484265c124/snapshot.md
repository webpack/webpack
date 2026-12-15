## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] whitespace[15,16] number[16,17]integer whitespace[17,18] number[18,19]integer whitespace[19,20] number[20,21]integer semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="inset" name[4,9] value[11,21]
      value[0]: Ident[11,15] value="auto"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Number[16,17] value=0 integer value[16,17]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Number[18,19] value=0 integer value[18,19]
      value[5]: Whitespace[19,20] value=" "
      value[6]: Number[20,21] value=0 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: auto 0 0 0;
}

```

## prints {"mode":"minify"}: code

```
a{inset:auto 0 0}
```

## prints {"mode":"copy"}: code

```
a { inset: auto 0 0 0; }
```
