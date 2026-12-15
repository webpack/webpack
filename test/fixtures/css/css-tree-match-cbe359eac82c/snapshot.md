## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] ident[8,9] comma[9,10] whitespace[10,11] ident[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value[0]: Ident[4,5] value="a"
      value[1]: Whitespace[5,6] value=" "
      value[2]: Delim[6,7] value="/"
      value[3]: Whitespace[7,8] value=" "
      value[4]: Ident[8,9] value="b"
      value[5]: Comma[9,10] value=","
      value[6]: Whitespace[10,11] value=" "
      value[7]: Ident[11,12] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  p: a / b, c;
}

```

## prints {"mode":"minify"}: code

```
a{p:a/b,c}
```

## prints {"mode":"copy"}: code

```
a{p:a / b, c}
```
