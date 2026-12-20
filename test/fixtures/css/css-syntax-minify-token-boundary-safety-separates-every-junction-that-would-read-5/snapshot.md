## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] delim[4,5] comment[5,9|7,7|5,7]/* ident[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="b" name[2,3] value[4,10]
      value[0]: Delim[4,5] value="@"
      value[1]: Ident[9,10] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  b: @/**/x;
}

```

## prints {"mode":"minify"}: code

```
a{b:@ x}
```

## prints {"mode":"copy"}: code

```
a{b:@/**/x}
```
