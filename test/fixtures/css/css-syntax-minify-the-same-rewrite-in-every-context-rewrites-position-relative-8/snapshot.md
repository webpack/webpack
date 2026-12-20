## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,23] colon[23,24] ident[24,32] semicolon[32,33] ident[33,40] colon[40,41] ident[41,46] semicolon[46,47] ident[47,53] colon[53,54] ident[54,61] semicolon[61,62] ident[62,73] colon[73,74] number[74,75]integer right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,77] name="layer" name[1,6] block[11,77]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,76] block[14,76]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,32] name="position" name[15,23] value[24,32]
        value: Ident[24,32] value="relative"
      declarations[1]: Declaration[33,46] name="display" name[33,40] value[41,46]
        value: Ident[41,46] value="block"
      declarations[2]: Declaration[47,61] name="cursor" name[47,53] value[54,61]
        value: Ident[54,61] value="pointer"
      declarations[3]: Declaration[62,75] name="line-height" name[62,73] value[74,75]
        value: Number[74,75] value=0 integer value[74,75]
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    position: relative;
    display: block;
    cursor: pointer;
    line-height: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{position:relative;display:block;cursor:pointer;line-height:0}}
```
