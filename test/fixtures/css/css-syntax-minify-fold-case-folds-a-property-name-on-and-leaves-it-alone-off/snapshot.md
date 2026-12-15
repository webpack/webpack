## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="COLOR" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":false}}: code

```
.a{COLOR:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":true}}: code

```
.a{color:red}
```

## prints {"mode":"copy"}: code

```
.a{COLOR:red}
```
