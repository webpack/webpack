## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,23] colon[23,24] ident[24,31] semicolon[31,32] ident[32,43] colon[43,44] number[44,45]integer semicolon[45,46] ident[46,53] colon[53,54] ident[54,59] semicolon[59,60] ident[60,68] colon[68,69] ident[69,77] right-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: AtRule[0,79] name="scope" name[1,6] block[13,79]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,78] block[16,78]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations[0]: Declaration[17,31] name="cursor" name[17,23] value[24,31]
        value: Ident[24,31] value="pointer"
      declarations[1]: Declaration[32,45] name="line-height" name[32,43] value[44,45]
        value: Number[44,45] value=0 integer value[44,45]
      declarations[2]: Declaration[46,59] name="display" name[46,53] value[54,59]
        value: Ident[54,59] value="block"
      declarations[3]: Declaration[60,77] name="position" name[60,68] value[69,77]
        value: Ident[69,77] value="relative"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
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
@scope(.card){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{cursor:pointer;line-height:0;display:block;position:relative}}
```
