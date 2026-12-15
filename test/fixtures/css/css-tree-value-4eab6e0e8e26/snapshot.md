## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] comment[5,13|7,11|5,7]/* ident[13,14] comment[14,22|16,20|14,16]/* delim[22,23] comment[23,31|25,29|23,25]/* number[31,32]integer comment[32,40|34,38|32,34]/* right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="p" name[2,3] value[4,41]
      value: SimpleBlock[4,41] value="("
        value[0]: Ident[13,14] value="x"
        value[1]: Delim[22,23] value="+"
        value[2]: Number[31,32] value=1 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  p: (/*test*/x/*test*/+/*test*/1/*test*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:(x+/**/1)}
```

## prints {"mode":"copy"}: code

```
a{p:(/*test*/x/*test*/+/*test*/1/*test*/)}
```
