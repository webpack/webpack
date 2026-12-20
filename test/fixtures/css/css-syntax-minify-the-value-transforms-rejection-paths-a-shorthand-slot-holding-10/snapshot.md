## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,19] whitespace[19,20] number[20,22]integer right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="border-image" name[2,14] value[15,22]
      value[0]: Ident[15,19] value="none"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Number[20,22] value=30 integer value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  border-image: none 30;
}

```

## prints {"mode":"minify"}: code

```
a{border-image:30}
```

## prints {"mode":"copy"}: code

```
a{border-image:none 30}
```
