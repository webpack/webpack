## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,11]integer right-parenthesis[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value: Function[4,12] name="sqrt" name[4,8]
        value: Number[9,11] value=16 integer value[9,11]
```

## prints {"mode":"beautify"}: code

```
a {
  p: sqrt(16);
}

```

## prints {"mode":"minify"}: code

```
a{p:4}
```

## prints {"mode":"copy"}: code

```
a{p:sqrt(16)}
```
