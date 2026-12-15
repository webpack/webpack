## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,7] whitespace[7,8] left-square-bracket[8,9] ident[9,10] right-square-bracket[10,11] whitespace[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--x" name[2,5] value[6,13]
      value[0]: Ident[6,7] value="a"
      value[1]: Whitespace[7,8] value=" "
      value[2]: SimpleBlock[8,11] value="["
        value: Ident[9,10] value="b"
      value[3]: Whitespace[11,12] value=" "
      value[4]: Ident[12,13] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: a [b] c;
}

```

## prints {"mode":"minify"}: code

```
a{--x:a[b]c}
```

## prints {"mode":"copy"}: code

```
a{--x:a [b] c}
```
