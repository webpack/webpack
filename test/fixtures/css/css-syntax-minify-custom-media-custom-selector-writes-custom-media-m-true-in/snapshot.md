## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,22] semicolon[22,23] at-keyword[23,29|24,29] whitespace[29,30] left-parenthesis[30,31] ident[31,34] right-parenthesis[34,35] whitespace[35,36] ident[36,39] whitespace[39,40] left-parenthesis[40,41] ident[41,46] right-parenthesis[46,47] left-curly-bracket[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,55] colon[55,56] ident[56,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: AtRule[0,22] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,22] value="true"
  rules[1]: AtRule[23,61] name="media" name[24,29] block[47,61]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: SimpleBlock[30,35] value="("
      value: Ident[31,34] value="--m"
    prelude[2]: Whitespace[35,36] value=" "
    prelude[3]: Ident[36,39] value="and"
    prelude[4]: Whitespace[39,40] value=" "
    prelude[5]: SimpleBlock[40,47] value="("
      value: Ident[41,46] value="hover"
    rules: QualifiedRule[48,60] block[49,60]
      prelude: Ident[48,49] value="a"
      declarations: Declaration[50,59] name="color" name[50,55] value[56,59]
        value: Ident[56,59] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m true;
@media (--m) and (hover) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m true;@media (--m) and (hover){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (hover){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m true;@media (--m) and (hover){a{color:red}}
```
