## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,19] colon[19,20] ident[20,34] right-parenthesis[34,35] whitespace[35,36] ident[36,38] whitespace[38,39] left-parenthesis[39,40] ident[40,48] colon[48,49] ident[49,55] right-parenthesis[55,56] left-curly-bracket[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,60] colon[60,61] number[61,62]integer right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="supports" name[1,9] block[56,64]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,35] value="("
      value[0]: Ident[11,19] value="position"
      value[1]: Colon[19,20] value=":"
      value[2]: Ident[20,34] value="-webkit-sticky"
    prelude[2]: Whitespace[35,36] value=" "
    prelude[3]: Ident[36,38] value="or"
    prelude[4]: Whitespace[38,39] value=" "
    prelude[5]: SimpleBlock[39,56] value="("
      value[0]: Ident[40,48] value="position"
      value[1]: Colon[48,49] value=":"
      value[2]: Ident[49,55] value="sticky"
    rules: QualifiedRule[57,63] block[58,63]
      prelude: Ident[57,58] value="a"
      declarations: Declaration[59,62] name="x" name[59,60] value[61,62]
        value: Number[61,62] value=1 integer value[61,62]
```

## prints {"mode":"beautify"}: code

```
@supports (position: -webkit-sticky) or (position: sticky) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(position:-webkit-sticky) or (position:sticky){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(position:sticky){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (position:-webkit-sticky) or (position:sticky){a{x:1}}
```
