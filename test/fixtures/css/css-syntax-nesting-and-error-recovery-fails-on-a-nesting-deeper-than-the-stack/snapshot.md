## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] colon[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[2,11]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,10] name="b" name[4,5] value[8,9]
      value: Ident[8,9] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{b:c}
```

## prints {"mode":"copy"}: code

```
a { b : c }
```
