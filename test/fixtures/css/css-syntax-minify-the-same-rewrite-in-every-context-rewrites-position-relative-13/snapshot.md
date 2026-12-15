## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,25] colon[25,26] ident[26,33] semicolon[33,34] ident[34,45] colon[45,46] number[46,47]integer semicolon[47,48] ident[48,55] colon[55,56] ident[56,61] semicolon[61,62] ident[62,70] colon[70,71] ident[71,79] right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: AtRule[0,81] name="starting-style" name[1,15] block[15,81]
    rules: QualifiedRule[16,80] block[18,80]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,33] name="cursor" name[19,25] value[26,33]
        value: Ident[26,33] value="pointer"
      declarations[1]: Declaration[34,47] name="line-height" name[34,45] value[46,47]
        value: Number[46,47] value=0 integer value[46,47]
      declarations[2]: Declaration[48,61] name="display" name[48,55] value[56,61]
        value: Ident[56,61] value="block"
      declarations[3]: Declaration[62,79] name="position" name[62,70] value[71,79]
        value: Ident[71,79] value="relative"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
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
@starting-style{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```
