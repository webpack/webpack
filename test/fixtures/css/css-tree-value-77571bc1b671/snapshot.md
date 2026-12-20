## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] whitespace[5,7] number[7,8]integer whitespace[8,10] right-parenthesis[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value: SimpleBlock[4,11] value="("
        value[0]: Whitespace[5,7] value="  "
        value[1]: Number[7,8] value=1 integer value[7,8]
        value[2]: Whitespace[8,10] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  p: (1);
}

```

## prints {"mode":"minify"}: code

```
a{p:(1)}
```

## prints {"mode":"copy"}: code

```
a{p:(  1  )}
```
