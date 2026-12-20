## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,8|6,7] left-parenthesis[8,9] ident[9,10] right-parenthesis[10,11] left-square-bracket[11,12] ident[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--x" name[2,5] value[6,13]
      value: Function[6,13] name="f" name[6,7]
        value[0]: SimpleBlock[8,11] value="("
          value: Ident[9,10] value="b"
        value[1]: SimpleBlock[11,13] value="["
          value: Ident[12,13] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: f((b)[c]);
}

```

## prints {"mode":"minify"}: code

```
a{--x:f((b)[c
```

## prints {"mode":"copy"}: code

```
a{--x:f((b)[c
```
