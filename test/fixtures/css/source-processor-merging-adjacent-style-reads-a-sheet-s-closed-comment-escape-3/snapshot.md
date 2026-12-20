## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] warning[9,10]:unexpected-character-in-url bad-url[4,15] semicolon[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] hash[34,38|35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="b" name[2,3] value[4,15]
      value: BadUrl[4,15] value="url(x(.png)"
    declarations[1]: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
  rules[1]: QualifiedRule[26,39] block[27,39]
    prelude: Ident[26,27] value="c"
    declarations: Declaration[28,38] name="color" name[28,33] value[34,38]
      value: Hash[34,38] value="00f" name[35,38]
```

## parses: errors

```
warning[9,10]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
a {
  b: url(x(.png);
  color: red;
}
c {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
a{b:url(x(.png);color:red}c{color:#00f}
```

## prints {"mode":"copy"}: code

```
a{b:url(x(.png);color:red}c{color:#00f}
```
