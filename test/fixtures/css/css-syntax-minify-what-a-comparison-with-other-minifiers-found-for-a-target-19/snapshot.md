## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] function[11,20|11,19] ident[20,21] right-parenthesis[21,22] right-parenthesis[22,23] whitespace[23,24] ident[24,26] whitespace[26,27] left-parenthesis[27,28] ident[28,29] colon[29,30] ident[30,31] right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="supports" name[1,9] block[32,40]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,23] value="("
      value: Function[11,22] name="selector" name[11,19]
        value: Ident[20,21] value="a"
    prelude[2]: Whitespace[23,24] value=" "
    prelude[3]: Ident[24,26] value="or"
    prelude[4]: Whitespace[26,27] value=" "
    prelude[5]: SimpleBlock[27,32] value="("
      value[0]: Ident[28,29] value="x"
      value[1]: Colon[29,30] value=":"
      value[2]: Ident[30,31] value="y"
    rules: QualifiedRule[33,39] block[34,39]
      prelude: Ident[33,34] value="a"
      declarations: Declaration[35,38] name="x" name[35,36] value[37,38]
        value: Number[37,38] value=1 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
@supports (selector(a)) or (x: y) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(selector(a)) or (x:y){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(selector(a)) or (x:y){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (selector(a)) or (x:y){a{x:1}}
```
