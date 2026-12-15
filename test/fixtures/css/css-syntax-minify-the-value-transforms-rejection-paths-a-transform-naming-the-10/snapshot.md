## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] number[18,19]integer right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="transform" name[2,11] value[12,20]
      value: Function[12,20] name="skewX" name[12,17]
        value: Number[18,19] value=0 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: skewX(0);
}

```

## prints {"mode":"minify"}: code

```
a{transform:skew(0)}
```

## prints {"mode":"copy"}: code

```
a{transform:skewX(0)}
```
