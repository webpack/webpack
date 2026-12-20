## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-parenthesis[6,7] ident[7,8] whitespace[8,9] error[10,11]:eof-in-escape ident[9,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="--v" name[2,5] value[6,11]
      value: SimpleBlock[6,11] value="("
        value[0]: Ident[7,8] value="x"
        value[1]: Whitespace[8,9] value=" "
        value[2]: Ident[9,11] value="y�"
```

## parses: errors

```
error[10,11]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
a {
  --v: (x y�);
}

```

## prints {"mode":"minify"}: code

```
a{--v:(x y�)}
```

## prints {"mode":"copy"}: code

```
a{--v:(x y\
```
