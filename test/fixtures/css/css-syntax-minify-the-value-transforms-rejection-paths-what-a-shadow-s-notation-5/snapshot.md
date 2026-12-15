## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] ident[21,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="box-shadow" name[2,12] value[13,33]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Dimension[17,20] name="px" value=2 integer name[18,20] value[17,18]
      value[5]: Whitespace[20,21] value=" "
      value[6]: Ident[21,33] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 0 2px currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 2px}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 2px currentcolor}
```
