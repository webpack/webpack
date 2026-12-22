## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,15] colon[15,16] ident[16,21] whitespace[21,22] ident[22,26] semicolon[26,27] ident[27,32] colon[32,33] function[33,44|33,43] ident[44,47] comma[47,48] ident[48,52] right-parenthesis[52,53] semicolon[53,54] ident[54,64] colon[64,65] url[65,99|69,98] right-curly-bracket[99,100] end=100
```

## parses: tree

```
length 769, sha256 7e97b54638091511
Stylesheet[0,100]
  rules: QualifiedRule[0,100] block[2,100]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,26] name="color-scheme" name[3
…
       value[2]: Ident[48,52] value="blue"
    declarations[2]: Declaration[54,99] name="background" name[54,64] value[65,99]
      value: Url[65,99] value="data:image/svg+xml,%3Csvg/%3E" value[69,98]
```

## prints {"mode":"beautify"}: code

```
.a {
  color-scheme: light dark;
  color: light-dark(red, blue);
  background: url(data:image/svg+xml,%3Csvg/%3E);
}

```

## prints {"mode":"minify"}: code

```
.a{color-scheme:light dark;color:light-dark(red,blue);background:url(data:image/svg+xml,<svg/>)}
```

## prints {"mode":"copy"}: code

```
.a{color-scheme:light dark;color:light-dark(red,blue);background:url(data:image/svg+xml,%3Csvg/%3E)}
```

## prints {"print":"processAsync","mode":"minify","environment":{"browsers":["chrome 100"]},"renderEmbeddedSource":"as-written"}: code

```
.a{color-scheme:light dark;color:var(--webpack-light,red)var(--webpack-dark,blue);--webpack-light:initial;--webpack-dark:;background:url(data:image/svg+xml,<svg/>)}@media (prefers-color-scheme:dark){.a{--webpack-light:;--webpack-dark:initial}}:where(:root){--webpack-light:initial;--webpack-dark:}
```
