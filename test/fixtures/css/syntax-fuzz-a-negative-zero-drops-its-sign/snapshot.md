## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] colon[2,3] number[3,7]number end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[0,7]
    declarations: Declaration[1,7] name="a" name[1,2] value[3,7]
      value: Number[3,7] value=0 value[3,7]
```

## prints {"mode":"beautify"}: code

```
 {
  a: -0e3;
}

```

## prints {"mode":"minify"}: code

```
{a:0}
```

## prints {"mode":"copy"}: code

```
{a:-0e3
```
