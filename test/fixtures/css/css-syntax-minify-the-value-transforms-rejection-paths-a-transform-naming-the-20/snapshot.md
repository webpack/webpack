## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] function[18,22|18,21] ident[22,25] right-parenthesis[25,26] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="transform" name[2,11] value[12,27]
      value: Function[12,27] name="skewX" name[12,17]
        value: Function[18,26] name="var" name[18,21]
          value: Ident[22,25] value="--a"
```

## prints {"mode":"beautify"}: code

```
a {
  transform: skewX(var(--a));
}

```

## prints {"mode":"minify"}: code

```
a{transform:skewX(var(--a))}
```

## prints {"mode":"copy"}: code

```
a{transform:skewX(var(--a))}
```
