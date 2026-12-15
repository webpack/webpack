## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,7] whitespace[7,8] left-parenthesis[8,9] ident[9,10] right-parenthesis[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="--x" name[2,5] value[6,11]
      value[0]: Ident[6,7] value="a"
      value[1]: Whitespace[7,8] value=" "
      value[2]: SimpleBlock[8,11] value="("
        value: Ident[9,10] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: a (b);
}

```

## prints {"mode":"minify"}: code

```
a{--x:a (b)}
```

## prints {"mode":"copy"}: code

```
a{--x:a (b)}
```
