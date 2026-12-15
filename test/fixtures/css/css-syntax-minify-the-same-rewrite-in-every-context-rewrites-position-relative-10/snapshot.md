## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,26] colon[26,27] ident[27,35] semicolon[35,36] ident[36,43] colon[43,44] ident[44,49] semicolon[49,50] ident[50,56] colon[56,57] ident[57,64] semicolon[64,65] ident[65,76] colon[76,77] number[77,78]integer right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: AtRule[0,80] name="scope" name[1,6] block[14,80]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,79] block[17,79]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,35] name="position" name[18,26] value[27,35]
        value: Ident[27,35] value="relative"
      declarations[1]: Declaration[36,49] name="display" name[36,43] value[44,49]
        value: Ident[44,49] value="block"
      declarations[2]: Declaration[50,64] name="cursor" name[50,56] value[57,64]
        value: Ident[57,64] value="pointer"
      declarations[3]: Declaration[65,78] name="line-height" name[65,76] value[77,78]
        value: Number[77,78] value=0 integer value[77,78]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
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
@scope(.card){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{position:relative;display:block;cursor:pointer;line-height:0}}
```
