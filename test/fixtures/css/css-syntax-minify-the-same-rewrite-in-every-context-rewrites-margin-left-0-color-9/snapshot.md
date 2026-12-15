## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] semicolon[24,25] ident[25,36] colon[36,37] number[37,38]integer semicolon[38,39] ident[39,58] colon[58,59] dimension[59,62|59,60|60,62]integer semicolon[62,63] ident[63,70] colon[70,71] ident[71,76] right-curly-bracket[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: AtRule[0,78] name="layer" name[1,6] block[11,78]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,77] block[14,77]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
      declarations[1]: Declaration[25,38] name="margin-left" name[25,36] value[37,38]
        value: Number[37,38] value=0 integer value[37,38]
      declarations[2]: Declaration[39,62] name="margin-inline-start" name[39,58] value[59,62]
        value: Dimension[59,62] name="px" value=8 integer name[60,62] value[59,60]
      declarations[3]: Declaration[63,76] name="display" name[63,70] value[71,76]
        value: Ident[71,76] value="block"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    color: red;
    margin-left: 0;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```
