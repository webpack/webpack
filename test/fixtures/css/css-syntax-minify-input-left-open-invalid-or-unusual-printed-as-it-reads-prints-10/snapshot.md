## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,10] semicolon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[2,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="z"
    declarations: Declaration[3,10] name="color" name[3,8] value[9,10]
      value: Ident[9,10] value="t"
```

## parses: errors

```
warning[14,15]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.z {
  color: t;
  eal;
}

```

## prints {"mode":"minify"}: code

```
.z{color:t;eal}
```

## prints {"mode":"copy"}: code

```
.z{color:t;eal}
```
