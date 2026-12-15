## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,11] colon[11,12] whitespace[12,13] number[13,14]integer end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="atrule" name[1,7] block[8,14]
    prelude: Whitespace[7,8] value=" "
    declarations: Declaration[10,14] name="a" name[10,11] value[13,14]
      value: Number[13,14] value=1 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
@atrule {
  a: 1;
}

```

## prints {"mode":"minify"}: code

```
@atrule{a:1}
```

## prints {"mode":"copy"}: code

```
@atrule { a: 1
```
