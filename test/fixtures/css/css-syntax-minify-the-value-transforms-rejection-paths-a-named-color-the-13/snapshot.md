## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="animation-name" name[2,16] value[17,22]
      value: Ident[17,22] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-name: white;
}

```

## prints {"mode":"minify"}: code

```
a{animation-name:white}
```

## prints {"mode":"copy"}: code

```
a{animation-name:white}
```
