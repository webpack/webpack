## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] left-square-bracket[3,4] ident[4,5] delim[5,6] string[6,23|7,22] right-square-bracket[23,24] left-curly-bracket[24,25] ident[25,35] colon[35,36] url[36,70|40,69] right-curly-bracket[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
length 522, sha256 2a63ffc660b7e53c
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[2,72]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,71] block[24,71]
      prelude: SimpleBlo
…
6,23] value=")}.x{color:red}" value[7,22]
      declarations: Declaration[25,70] name="background" name[25,35] value[36,70]
        value: Url[36,70] value="data:image/svg+xml,%3Csvg/%3E" value[40,69]
```

## prints {"mode":"beautify"}: code

```
.p {
  [x=")}.x{color:red}"] {
    background: url(data:image/svg+xml,%3Csvg/%3E);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{[x=")}.x{color:red}"]{background:url(data:image/svg+xml,<svg/>)}}
```

## prints {"mode":"copy"}: code

```
.p{[x=")}.x{color:red}"]{background:url(data:image/svg+xml,%3Csvg/%3E)}}
```

## prints {"print":"processAsync","mode":"minify","environment":{"browsers":["chrome 100"]},"renderEmbeddedSource":"as-written"}: code

```
.p [x=")}.x{color:red}"]{background:url(data:image/svg+xml,<svg/>)}
```
