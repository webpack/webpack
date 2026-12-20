## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] right-curly-bracket[13,14] at-keyword[14,27|15,27] whitespace[27,28] url[28,34|32,33] semicolon[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: AtRule[0,14] name="media" name[1,6] block[12,14]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
  rules[1]: AtRule[14,34] name="namespace" name[15,27]
    prelude[0]: Whitespace[27,28] value=" "
    prelude[1]: Url[28,34] value="x" value[32,33]
```

## prints {"mode":"beautify"}: code

```
@media print {
}
@\6e amespace url(x);

```

## prints {"mode":"minify"}: code

```
@media print{}@namespace url(x);
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
@media print{}@\6e amespace url(x);
```

## prints {"mode":"copy"}: code

```
@media print{}@\6e amespace url(x);
```
