## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,21] semicolon[21,22] ident[22,29] colon[29,30] ident[30,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="display" name[2,9] value[10,21]
      value: Ident[10,21] value="-ms-flexbox"
    declarations[1]: Declaration[22,34] name="display" name[22,29] value[30,34]
      value: Ident[30,34] value="flex"
```

## prints {"mode":"beautify"}: code

```
a {
  display: -ms-flexbox;
  display: flex;
}

```

## prints {"mode":"minify"}: code

```
a{display:-ms-flexbox;display:flex}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{display:flex}
```

## prints {"mode":"minify","environment":{"browsers":["ie 10"]}}: code

```
a{display:-ms-flexbox;display:flex}
```

## prints {"mode":"copy"}: code

```
a{display:-ms-flexbox;display:flex}
```
