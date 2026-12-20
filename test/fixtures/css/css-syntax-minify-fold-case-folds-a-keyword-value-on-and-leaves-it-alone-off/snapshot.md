## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,21] name="color" name[3,8] value[9,21]
      value: Ident[9,21] value="currentColor"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: currentColor;
}

```

## prints {"mode":"minify"}: code

```
.a{color:currentcolor}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":false}}: code

```
.a{color:currentColor}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":true}}: code

```
.a{color:currentcolor}
```

## prints {"mode":"copy"}: code

```
.a{color:currentColor}
```
