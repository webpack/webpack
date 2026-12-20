## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,23] semicolon[23,24] at-keyword[24,30|25,30] left-parenthesis[30,31] ident[31,34] right-parenthesis[34,35] left-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,39] colon[39,40] ident[40,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: AtRule[0,23] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--x"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,23] value="false"
  rules[1]: AtRule[24,43] name="media" name[25,30] block[35,43]
    prelude: SimpleBlock[30,35] value="("
      value: Ident[31,34] value="--x"
    rules: QualifiedRule[36,42] block[37,42]
      prelude: Ident[36,37] value="a"
      declarations: Declaration[38,41] name="b" name[38,39] value[40,41]
        value: Ident[40,41] value="c"
```

## prints {"mode":"beautify"}: code

```
@custom-media --x false;
@media (--x) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --x false;@media (--x){a{b:c}}
```

## prints {"transforms":{"customMedia":true,"customSelectors":true},"environment":{"browsers":["chrome 120"]},"mode":"minify"}: code

```
@media not all{a{b:c}}
```

## prints {"mode":"copy"}: code

```
@custom-media --x false;@media(--x){a{b:c}}
```
