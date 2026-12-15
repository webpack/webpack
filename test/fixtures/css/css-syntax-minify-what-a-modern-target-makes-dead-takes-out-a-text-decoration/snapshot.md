## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] semicolon[27,28] ident[28,51] colon[51,52] ident[52,61] semicolon[61,62] ident[62,77] colon[77,78] ident[78,87] whitespace[87,88] ident[88,94] semicolon[94,95] ident[95,118] colon[118,119] ident[119,128] whitespace[128,129] ident[129,135] right-curly-bracket[135,136] end=136
```

## parses: tree

```
Stylesheet[0,136]
  rules: QualifiedRule[0,136] block[1,136]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="text-decoration" name[2,17] value[18,27]
      value: Ident[18,27] value="underline"
    declarations[1]: Declaration[28,61] name="-webkit-text-decoration" name[28,51] value[52,61]
      value: Ident[52,61] value="underline"
    declarations[2]: Declaration[62,94] name="text-decoration" name[62,77] value[78,94]
      value[0]: Ident[78,87] value="underline"
      value[1]: Whitespace[87,88] value=" "
      value[2]: Ident[88,94] value="dotted"
    declarations[3]: Declaration[95,135] name="-webkit-text-decoration" name[95,118] value[119,135]
      value[0]: Ident[119,128] value="underline"
      value[1]: Whitespace[128,129] value=" "
      value[2]: Ident[129,135] value="dotted"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline;
  -webkit-text-decoration: underline;
  text-decoration: underline dotted;
  -webkit-text-decoration: underline dotted;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline;-webkit-text-decoration:underline;text-decoration:underline dotted;-webkit-text-decoration:underline dotted}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{text-decoration:underline dotted}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline;-webkit-text-decoration:underline;text-decoration:underline dotted;-webkit-text-decoration:underline dotted}
```
