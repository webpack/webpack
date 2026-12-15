## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,24] semicolon[24,25] at-keyword[25,31|26,31] whitespace[31,32] left-parenthesis[32,33] ident[33,38] right-parenthesis[38,39] whitespace[39,40] ident[40,42] whitespace[42,43] left-parenthesis[43,44] ident[44,47] right-parenthesis[47,48] left-curly-bracket[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,56] colon[56,57] ident[57,60] right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: AtRule[0,24] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,24] value="screen"
  rules[1]: AtRule[25,62] name="media" name[26,31] block[48,62]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: SimpleBlock[32,39] value="("
      value: Ident[33,38] value="hover"
    prelude[2]: Whitespace[39,40] value=" "
    prelude[3]: Ident[40,42] value="or"
    prelude[4]: Whitespace[42,43] value=" "
    prelude[5]: SimpleBlock[43,48] value="("
      value: Ident[44,47] value="--m"
    rules: QualifiedRule[49,61] block[50,61]
      prelude: Ident[49,50] value="a"
      declarations: Declaration[51,60] name="color" name[51,56] value[57,60]
        value: Ident[57,60] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m screen;
@media (hover) or (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m screen;@media (hover) or (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (hover) or (--m){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m screen;@media (hover) or (--m){a{color:red}}
```
