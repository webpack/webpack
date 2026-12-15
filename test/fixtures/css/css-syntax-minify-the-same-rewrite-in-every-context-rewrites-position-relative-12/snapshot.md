## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,27] colon[27,28] ident[28,36] semicolon[36,37] ident[37,44] colon[44,45] ident[45,50] semicolon[50,51] ident[51,57] colon[57,58] ident[58,65] semicolon[65,66] ident[66,77] colon[77,78] number[78,79]integer right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: AtRule[0,81] name="starting-style" name[1,15] block[15,81]
    rules: QualifiedRule[16,80] block[18,80]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,36] name="position" name[19,27] value[28,36]
        value: Ident[28,36] value="relative"
      declarations[1]: Declaration[37,50] name="display" name[37,44] value[45,50]
        value: Ident[45,50] value="block"
      declarations[2]: Declaration[51,65] name="cursor" name[51,57] value[58,65]
        value: Ident[58,65] value="pointer"
      declarations[3]: Declaration[66,79] name="line-height" name[66,77] value[78,79]
        value: Number[78,79] value=0 integer value[78,79]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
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
@starting-style{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{position:relative;display:block;cursor:pointer;line-height:0}}
```
