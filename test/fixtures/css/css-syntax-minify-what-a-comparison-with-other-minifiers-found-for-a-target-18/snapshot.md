## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] function[12,21|12,20] ident[21,22] right-parenthesis[22,23] right-parenthesis[23,24] whitespace[24,25] ident[25,27] whitespace[27,28] left-parenthesis[28,29] ident[29,30] colon[30,31] ident[31,32] right-parenthesis[32,33] right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,38] colon[38,39] number[39,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="supports" name[1,9] block[34,42]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,34] value="("
      value[0]: SimpleBlock[11,24] value="("
        value: Function[12,23] name="selector" name[12,20]
          value: Ident[21,22] value="a"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,27] value="or"
      value[3]: Whitespace[27,28] value=" "
      value[4]: SimpleBlock[28,33] value="("
        value[0]: Ident[29,30] value="x"
        value[1]: Colon[30,31] value=":"
        value[2]: Ident[31,32] value="y"
    rules: QualifiedRule[35,41] block[36,41]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,40] name="x" name[37,38] value[39,40]
        value: Number[39,40] value=1 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
@supports ((selector(a)) or (x: y)) {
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
@supports ((selector(a)) or (x:y)){a{x:1}}
```
