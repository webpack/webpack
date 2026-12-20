## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] comment[9,17|11,15|9,11]/* ident[17,18] comment[18,26|20,24|18,20]/* right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="p" name[2,3] value[4,27]
      value: Function[4,27] name="test" name[4,8]
        value: Ident[17,18] value="n"
```

## prints {"mode":"beautify"}: code

```
a {
  p: test(/*test*/ n /*test*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:test(n)}
```

## prints {"mode":"copy"}: code

```
a{p:test(/*test*/n/*test*/)}
```
