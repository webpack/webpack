## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,21] colon[21,22] ident[22,29] semicolon[29,30] ident[30,41] colon[41,42] number[42,43]integer semicolon[43,44] ident[44,51] colon[51,52] ident[52,57] semicolon[57,58] ident[58,66] colon[66,67] ident[67,75] right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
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
      declarations[0]: Declaration[15,29] name="cursor" name[15,21] value[22,29]
        value: Ident[22,29] value="pointer"
      declarations[1]: Declaration[30,43] name="line-height" name[30,41] value[42,43]
        value: Number[42,43] value=0 integer value[42,43]
      declarations[2]: Declaration[44,57] name="display" name[44,51] value[52,57]
        value: Ident[52,57] value="block"
      declarations[3]: Declaration[58,75] name="position" name[58,66] value[67,75]
        value: Ident[67,75] value="relative"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    cursor: pointer;
    line-height: 0;
    display: block;
    position: relative;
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
@layer base{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```
