## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,9] semicolon[9,10] delim[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[12,17]
    prelude[0]: Ident[0,5] value="color"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,9] value="red"
    prelude[3]: Semicolon[9,10] value=";"
    prelude[4]: Delim[10,11] value="."
    prelude[5]: Ident[11,12] value="a"
    declarations: Declaration[13,16] name="x" name[13,14] value[15,16]
      value: Number[15,16] value=1 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
color:red;.a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
color:red;.a{x:1}
```

## parses {"entry":"parseABlocksContents"}: tree

```
Declaration[0,9] name="color" name[0,5] value[6,9]
  value: Ident[6,9] value="red"
QualifiedRule[10,17] block[12,17]
  prelude[0]: Delim[10,11] value="."
  prelude[1]: Ident[11,12] value="a"
  declarations: Declaration[13,16] name="x" name[13,14] value[15,16]
    value: Number[15,16] value=1 integer value[15,16]
```

## prints {"mode":"copy"}: code

```
color:red;.a{x:1}
```
