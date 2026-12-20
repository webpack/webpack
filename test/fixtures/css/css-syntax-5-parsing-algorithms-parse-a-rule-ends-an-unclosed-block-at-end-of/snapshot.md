## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[1,5]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
a{x:1}
```

## parses {"entry":"parseARule"}: tree

```
QualifiedRule[0,5] block[1,5]
  prelude: Ident[0,1] value="a"
  declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
    value: Number[4,5] value=1 integer value[4,5]
```

## prints {"mode":"copy"}: code

```
a{x:1
```
