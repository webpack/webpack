## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="b:c" name[2,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
```

## prints {"mode":"beautify"}: code

```
a {
  b\:c: 1;
}

```

## prints {"mode":"minify"}: code

```
a{b\:c:1}
```

## prints {"mode":"copy"}: code

```
a{b\:c:1}
```
