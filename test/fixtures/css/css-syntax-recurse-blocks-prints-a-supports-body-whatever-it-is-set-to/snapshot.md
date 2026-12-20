## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="supports" name[1,9] block[15,25]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="b"
    rules: QualifiedRule[16,24] block[17,24]
      prelude: Ident[16,17] value="x"
      declarations: Declaration[18,23] name="top" name[18,21] value[22,23]
        value: Number[22,23] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) {
  x {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b){x{top:0}}
```

## prints {"mode":"minify","recurseBlocks":false}: code

```
@supports(a:b){x{top:0}}
```

## prints {"mode":"copy"}: code

```
@supports (a:b){x{top:0}}
```
