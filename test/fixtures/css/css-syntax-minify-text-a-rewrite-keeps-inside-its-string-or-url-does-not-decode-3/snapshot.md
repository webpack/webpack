## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] url[14,47|18,46] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,47] name="background" name[3,13] value[14,47]
      value: Url[14,47] value="data:text/plain,%25%34%31%3C" value[18,46]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(data:text/plain,%25%34%31%3C);
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(data:text/plain,%2541<)}
```

## prints {"mode":"copy"}: code

```
.a{background:url(data:text/plain,%25%34%31%3C)}
```
