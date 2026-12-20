## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] comment[9,17|11,15|9,11]/* ident[17,18] comment[18,26|20,24|18,20]/* comma[26,27] comment[27,35|29,33|27,29]/* ident[35,36] comment[36,44|38,42|36,38]/* right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="p" name[2,3] value[4,45]
      value: Function[4,45] name="test" name[4,8]
        value[0]: Ident[17,18] value="x"
        value[1]: Comma[26,27] value=","
        value[2]: Ident[35,36] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  p: test(/*test*/ x /*test*/, /*test*/ y /*test*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:test(x,y)}
```

## prints {"mode":"copy"}: code

```
a{p:test(/*test*/x/*test*/,/*test*/y/*test*/)}
```
