## tokenizes: tokens

```
length 2297927, sha256 84d59c89a577e497
delim[0,1] ident[1,2] delim[2,3] ident[3,4] delim[4,5] ident[5,6] delim[6,7] ident[7,8] delim[8,9] ident[9,10] delim[10,11] ident[11,12] delim[12,13] ident[13,14] delim[14,15] ident[15,16] delim[16,17
…
[119997,119998] delim[119998,119999] ident[119999,120000] left-curly-bracket[120000,120001] ident[120001,120006] colon[120006,120007] ident[120007,120010] right-curly-bracket[120010,120011] end=120011
```

## parses: tree

```
length 5906894, sha256 e9a412027172b20c
Stylesheet[0,120011]
  rules: QualifiedRule[0,120011] block[120000,120011]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Delim[2,3] value="."
    prelude[3]
…
"."
    prelude[119999]: Ident[119999,120000] value="a"
    declarations: Declaration[120001,120010] name="color" name[120001,120006] value[120007,120010]
      value: Ident[120007,120010] value="red"
```

## prints {"mode":"beautify"}: code

```
length 120018, sha256 39c9b9af9e4f00a1
.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a
…
.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
length 120011, sha256 5321aab2b239da87
.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a
…
a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a{color:red}
```

## prints {"mode":"copy"}: code

```
length 120011, sha256 5321aab2b239da87
.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a
…
a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a{color:red}
```
