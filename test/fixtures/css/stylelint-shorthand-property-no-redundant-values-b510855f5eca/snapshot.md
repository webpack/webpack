## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer whitespace[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] number[17,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="inset" name[4,9] value[11,18]
      value[0]: Number[11,12] value=0 integer value[11,12]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Number[13,14] value=0 integer value[13,14]
      value[3]: Whitespace[14,15] value=" "
      value[4]: Number[15,16] value=0 integer value[15,16]
      value[5]: Whitespace[16,17] value=" "
      value[6]: Number[17,18] value=0 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 0 0 0 0;
}

```

## prints {"mode":"minify"}: code

```
a{inset:0}
```

## prints {"mode":"copy"}: code

```
a { inset: 0 0 0 0; }
```
