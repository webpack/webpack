## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] url[11,20|15,19] semicolon[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] url[29,38|33,37] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,20] name="image" name[4,9] value[11,20]
      value: Url[11,20] value="#foo" value[15,19]
    declarations[1]: Declaration[22,38] name="image" name[22,27] value[29,38]
      value: Url[29,38] value="#bar" value[33,37]
```

## prints {"mode":"beautify"}: code

```
p {
  image: url(#foo);
  image: url(#bar);
}

```

## prints {"mode":"minify"}: code

```
p{image:url(#foo);image:url(#bar)}
```

## prints {"mode":"copy"}: code

```
p { image: url(#foo); image: url(#bar); }
```
