## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] colon[2,3] number[3,4]integer right-curly-bracket[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[0,5]
    declarations: Declaration[1,4] name="x" name[1,2] value[3,4]
      value: Number[3,4] value=1 integer value[3,4]
```

## prints {"mode":"beautify"}: code

```
 {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
{x:1}
```

## prints {"mode":"copy"}: code

```
{x:1}
```
