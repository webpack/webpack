## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] semicolon[4,5] ident[5,6] colon[6,7] ident[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[2,9]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="x"
    declarations: Declaration[5,8] name="b" name[5,6] value[7,8]
      value: Ident[7,8] value="c"
```

## parses: errors

```
warning[4,5]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
.x {
  a;
  b: c;
}

```

## prints {"mode":"minify"}: code

```
.x{a;b:c}
```

## prints {"mode":"copy"}: code

```
.x{a;b:c}
```
