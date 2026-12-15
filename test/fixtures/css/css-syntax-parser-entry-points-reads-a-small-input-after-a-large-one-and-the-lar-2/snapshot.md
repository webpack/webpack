## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="d"
    declarations: Declaration[2,5] name="e" name[2,3] value[4,5]
      value: Ident[4,5] value="f"
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="g"
    declarations: Declaration[8,11] name="h" name[8,9] value[10,11]
      value: Ident[10,11] value="i"
```

## prints {"mode":"beautify"}: code

```
d {
  e: f;
}
g {
  h: i;
}

```

## prints {"mode":"minify"}: code

```
d{e:f}g{h:i}
```

## prints {"mode":"copy"}: code

```
d{e:f}g{h:i}
```
