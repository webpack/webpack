## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] function[22,27|22,26] number[27,28]integer right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="-webkit-perspective" name[2,21] value[22,29]
      value: Function[22,29] name="calc" name[22,26]
        value: Number[27,28] value=5 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-perspective: calc(5);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-perspective:calc(5)}
```

## prints {"mode":"copy"}: code

```
a{-webkit-perspective:calc(5)}
```
