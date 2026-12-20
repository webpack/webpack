## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="display" name[2,9] value[10,21]
      value: Ident[10,21] value="-ms-flexbox"
```

## prints {"mode":"beautify"}: code

```
a {
  display: -ms-flexbox;
}

```

## prints {"mode":"minify"}: code

```
a{display:-ms-flexbox}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{display:-ms-flexbox}
```

## prints {"mode":"copy"}: code

```
a{display:-ms-flexbox}
```
