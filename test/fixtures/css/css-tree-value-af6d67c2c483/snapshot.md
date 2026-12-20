## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] comment[5,13|7,11|5,7]/* number[13,14]integer comment[14,22|16,20|14,16]/* right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="p" name[2,3] value[4,23]
      value: SimpleBlock[4,23] value="("
        value: Number[13,14] value=1 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  p: (/*test*/1/*test*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:(1)}
```

## prints {"mode":"copy"}: code

```
a{p:(/*test*/1/*test*/)}
```
