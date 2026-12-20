## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,24] semicolon[24,25] at-keyword[25,31|26,31] whitespace[31,32] ident[32,37] whitespace[37,38] ident[38,41] whitespace[41,42] left-parenthesis[42,43] ident[43,46] right-parenthesis[46,47] left-curly-bracket[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,55] colon[55,56] ident[56,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: AtRule[0,24] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,24] value="screen"
  rules[1]: AtRule[25,61] name="media" name[26,31] block[47,61]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: Ident[32,37] value="print"
    prelude[2]: Whitespace[37,38] value=" "
    prelude[3]: Ident[38,41] value="and"
    prelude[4]: Whitespace[41,42] value=" "
    prelude[5]: SimpleBlock[42,47] value="("
      value: Ident[43,46] value="--m"
    rules: QualifiedRule[48,60] block[49,60]
      prelude: Ident[48,49] value="a"
      declarations: Declaration[50,59] name="color" name[50,55] value[56,59]
        value: Ident[56,59] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m screen;
@media print and (--m) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m screen;@media print and (--m){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media print and (--m){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m screen;@media print and (--m){a{color:red}}
```
