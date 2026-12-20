## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,21] colon[21,22] number[22,23]integer semicolon[23,24] ident[24,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,44] colon[44,45] ident[45,49] semicolon[49,50] ident[50,61] colon[61,62] dimension[62,67|62,65|65,67]integer right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: AtRule[0,69] name="layer" name[1,6] block[11,69]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,68] block[14,68]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,23] name="margin" name[15,21] value[22,23]
        value: Number[22,23] value=0 integer value[22,23]
      declarations[1]: Declaration[24,33] name="padding" name[24,31] value[32,33]
        value: Number[32,33] value=0 integer value[32,33]
      declarations[2]: Declaration[34,49] name="list-style" name[34,44] value[45,49]
        value: Ident[45,49] value="none"
      declarations[3]: Declaration[50,67] name="margin-left" name[50,61] value[62,67]
        value: Dimension[62,67] name="px" value=-15 integer name[65,67] value[62,65]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    margin: 0;
    padding: 0;
    list-style: none;
    margin-left: -15px;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{margin:0;padding:0;list-style:none;margin-left:-15px}}
```
