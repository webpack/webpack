## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] at-keyword[13,23|14,23] whitespace[23,24] url[24,30|28,29] semicolon[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] ident[35,36] right-curly-bracket[36,37] at-keyword[37,47|38,47] whitespace[47,48] url[48,54|52,53] semicolon[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: AtRule[0,56] name="media" name[1,6] block[12,56]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: AtRule[13,30] name="import" name[14,23]
      prelude[0]: Whitespace[23,24] value=" "
      prelude[1]: Url[24,30] value="x" value[28,29]
    rules[1]: QualifiedRule[31,37] block[32,37]
      prelude: Ident[31,32] value="t"
      declarations: Declaration[33,36] name="p" name[33,34] value[35,36]
        value: Ident[35,36] value="v"
    rules[2]: AtRule[37,54] name="import" name[38,47]
      prelude[0]: Whitespace[47,48] value=" "
      prelude[1]: Url[48,54] value="x" value[52,53]
```

## prints {"mode":"beautify"}: code

```
@media print {
  @\69 mport url(x);
  t {
    p: v;
  }
  @\69 mport url(x);
}

```

## prints {"mode":"minify"}: code

```
@media print{@import url(x);t{p:v}@import url(x)}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
@media print{@\69 mport url(x);t{p:v}@\69 mport url(x)}
```

## prints {"mode":"copy"}: code

```
@media print{@\69 mport url(x);t{p:v}@\69 mport url(x);}
```
