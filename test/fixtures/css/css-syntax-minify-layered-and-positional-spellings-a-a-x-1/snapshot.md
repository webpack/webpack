## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] delim[5,6] ident[6,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[9,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="a{"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,9] value="a["
    declarations: Declaration[10,13] name="x" name[10,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
.a\{,
.a\[ {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a\[,.a\{{x:1}
```

## prints {"mode":"copy"}: code

```
.a\{,.a\[{x:1}
```
