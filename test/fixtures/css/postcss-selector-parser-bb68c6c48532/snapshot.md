## tokenizes: tokens

```
length 737915, sha256 0d6ab8b616a4a653
delim[0,1] ident[1,2] delim[2,3] ident[3,4] delim[4,5] ident[5,6] delim[6,7] ident[7,8] delim[8,9] ident[9,10] delim[10,11] ident[11,12] delim[12,13] ident[13,14] delim[14,15] ident[15,16] delim[16,17
…
9996,39997] ident[39997,39998] delim[39998,39999] ident[39999,40000] left-curly-bracket[40000,40001] ident[40001,40006] colon[40006,40007] ident[40007,40010] right-curly-bracket[40010,40011] end=40011
```

## parses: tree

```
length 1926881, sha256 c13cc454f550946e
Stylesheet[0,40011]
  rules: QualifiedRule[0,40011] block[40000,40011]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Delim[2,3] value="."
    prelude[3]: Id
…
999] value="."
    prelude[39999]: Ident[39999,40000] value="a"
    declarations: Declaration[40001,40010] name="color" name[40001,40006] value[40007,40010]
      value: Ident[40007,40010] value="red"
```

## prints {"mode":"beautify"}: code

```
length 40018, sha256 4e13b2554fe34999
.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a
…
.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
length 40011, sha256 12b132888a353c3d
.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a
…
a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a{color:red}
```

## prints {"mode":"copy"}: code

```
length 40011, sha256 12b132888a353c3d
.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a
…
a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a{color:red}
```
