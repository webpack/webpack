## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer whitespace[5,6] delim[6,7] comment[7,11|9,9|7,9]/* delim[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="b" name[2,3] value[4,12]
      value[0]: Number[4,5] value=1 integer value[4,5]
      value[1]: Whitespace[5,6] value=" "
      value[2]: Delim[6,7] value="/"
      value[3]: Delim[11,12] value="*"
```

## prints {"mode":"beautify"}: code

```
a {
  b: 1 //**/*;
}

```

## prints {"mode":"minify"}: code

```
a{b:1/ *}
```

## prints {"mode":"copy"}: code

```
a{b:1 //**/*}
```
