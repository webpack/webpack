## tokenizes: tokens

```
length 3857927, sha256 15d51e5dcb5b9986
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] delim[6,7] ident[7,8] whitespace[8,9] delim[9,10] ident[10,11] whitespace[11,12] delim[12,13] ident[13,14] whitespace[14,15]
…
97,179998] ident[179998,179999] whitespace[179999,180000] left-curly-bracket[180000,180001] ident[180001,180006] colon[180006,180007] ident[180007,180010] right-curly-bracket[180010,180011] end=180011
```

## parses: tree

```
length 9326894, sha256 867486867ffafdc0
Stylesheet[0,180011]
  rules: QualifiedRule[0,180011] block[180000,180011]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelu
…
   prelude[179999]: Whitespace[179999,180000] value=" "
    declarations: Declaration[180001,180010] name="color" name[180001,180006] value[180007,180010]
      value: Ident[180007,180010] value="red"
```

## prints {"mode":"beautify"}: code

```
length 180017, sha256 8b101ecb8d312d96
.a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a
…
.a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
length 180010, sha256 9407758d55a5910f
.a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a
…
 .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a{color:red}
```

## prints {"mode":"copy"}: code

```
length 180011, sha256 489bb00bbde2bc84
.a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a
…
.a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a .a {color:red}
```
