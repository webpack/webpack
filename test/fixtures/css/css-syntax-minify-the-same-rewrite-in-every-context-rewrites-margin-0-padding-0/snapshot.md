## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] number[10,11]integer semicolon[11,12] ident[12,19] colon[19,20] number[20,21]integer semicolon[21,22] ident[22,32] colon[32,33] ident[33,37] semicolon[37,38] ident[38,49] colon[49,50] dimension[50,55|50,53|53,55]integer right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,11] name="margin" name[3,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
    declarations[1]: Declaration[12,21] name="padding" name[12,19] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
    declarations[2]: Declaration[22,37] name="list-style" name[22,32] value[33,37]
      value: Ident[33,37] value="none"
    declarations[3]: Declaration[38,55] name="margin-left" name[38,49] value[50,55]
      value: Dimension[50,55] name="px" value=-15 integer name[53,55] value[50,53]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: 0;
  padding: 0;
  list-style: none;
  margin-left: -15px;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:0 0 0-15px;padding:0;list-style:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{margin:0 0 0-15px;padding:0;list-style:none}
```

## prints {"mode":"copy"}: code

```
.a{margin:0;padding:0;list-style:none;margin-left:-15px}
```
