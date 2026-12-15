## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,29] colon[29,30] ident[30,34] right-parenthesis[34,35] whitespace[35,36] ident[36,38] whitespace[38,39] function[39,48|39,47] ident[48,49] right-parenthesis[49,50] left-curly-bracket[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,54] colon[54,55] number[55,56]integer right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="supports" name[1,9] block[50,58]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,35] value="("
      value[0]: Ident[11,29] value="-webkit-mask-image"
      value[1]: Colon[29,30] value=":"
      value[2]: Ident[30,34] value="none"
    prelude[2]: Whitespace[35,36] value=" "
    prelude[3]: Ident[36,38] value="or"
    prelude[4]: Whitespace[38,39] value=" "
    prelude[5]: Function[39,50] name="selector" name[39,47]
      value: Ident[48,49] value="a"
    rules: QualifiedRule[51,57] block[52,57]
      prelude: Ident[51,52] value="a"
      declarations: Declaration[53,56] name="x" name[53,54] value[55,56]
        value: Number[55,56] value=1 integer value[55,56]
```

## prints {"mode":"beautify"}: code

```
@supports (-webkit-mask-image: none) or selector(a) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(-webkit-mask-image:none) or selector(a){a{x:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(-webkit-mask-image:none) or selector(a){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (-webkit-mask-image:none) or selector(a){a{x:1}}
```
