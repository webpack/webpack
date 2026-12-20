## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,23] semicolon[23,24] at-keyword[24,30|25,30] whitespace[30,31] left-parenthesis[31,32] ident[32,35] right-parenthesis[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] left-parenthesis[41,42] ident[42,47] right-parenthesis[47,48] left-curly-bracket[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,56] colon[56,57] ident[57,60] right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: AtRule[0,23] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,23] value="false"
  rules[1]: AtRule[24,62] name="media" name[25,30] block[48,62]
    prelude[0]: Whitespace[30,31] value=" "
    prelude[1]: SimpleBlock[31,36] value="("
      value: Ident[32,35] value="--m"
    prelude[2]: Whitespace[36,37] value=" "
    prelude[3]: Ident[37,40] value="and"
    prelude[4]: Whitespace[40,41] value=" "
    prelude[5]: SimpleBlock[41,48] value="("
      value: Ident[42,47] value="hover"
    rules: QualifiedRule[49,61] block[50,61]
      prelude: Ident[49,50] value="a"
      declarations: Declaration[51,60] name="color" name[51,56] value[57,60]
        value: Ident[57,60] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m false;
@media (--m) and (hover) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m false;@media (--m) and (hover){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media not all{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m false;@media (--m) and (hover){a{color:red}}
```
