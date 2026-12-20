## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] comment[5,13|7,11|5,7]/* right-parenthesis[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value: SimpleBlock[4,14] value="("
```

## prints {"mode":"beautify"}: code

```
a {
  p: (/*test*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:()}
```

## prints {"mode":"copy"}: code

```
a{p:(/*test*/)}
```
