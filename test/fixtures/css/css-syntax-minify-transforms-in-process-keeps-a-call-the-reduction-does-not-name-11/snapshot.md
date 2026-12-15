## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] comma[22,23] right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="transform" name[2,11] value[12,24]
      value: Function[12,24] name="translate" name[12,21]
        value: Comma[22,23] value=","
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(,);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(,)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(,)}
```
