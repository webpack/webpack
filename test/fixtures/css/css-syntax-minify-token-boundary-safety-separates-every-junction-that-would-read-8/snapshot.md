## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] delim[4,5] comment[5,9|7,7|5,7]/* delim[9,10] ident[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="b" name[2,3] value[4,11]
      value[0]: Delim[4,5] value="<"
      value[1]: Delim[9,10] value="!"
      value[2]: Ident[10,11] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  b: </**/!x;
}

```

## prints {"mode":"minify"}: code

```
a{b:< !x}
```

## prints {"mode":"copy"}: code

```
a{b:</**/!x}
```
