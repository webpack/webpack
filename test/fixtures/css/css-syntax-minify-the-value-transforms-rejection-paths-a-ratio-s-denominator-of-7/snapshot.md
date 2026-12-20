## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer delim[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="width" name[2,7] value[8,11]
      value[0]: Number[8,9] value=2 integer value[8,9]
      value[1]: Delim[9,10] value="/"
      value[2]: Number[10,11] value=1 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 2/1;
}

```

## prints {"mode":"minify"}: code

```
a{width:2/1}
```

## prints {"mode":"copy"}: code

```
a{width:2/1}
```
