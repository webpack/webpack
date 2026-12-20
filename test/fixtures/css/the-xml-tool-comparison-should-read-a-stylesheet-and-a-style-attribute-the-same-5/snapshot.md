## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="display" name[2,9] value[10,15]
      value: Ident[10,15] value="block"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a{display:block}
```

## prints {"mode":"copy"}: code

```
a{display:block}
```
