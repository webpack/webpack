## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] function[18,27|18,26] number[27,28]integer right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="backdrop-filter" name[2,17] value[18,29]
      value: Function[18,29] name="saturate" name[18,26]
        value: Number[27,28] value=1 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  backdrop-filter: saturate(1);
}

```

## prints {"mode":"minify"}: code

```
a{backdrop-filter:saturate()}
```

## prints {"mode":"copy"}: code

```
a{backdrop-filter:saturate(1)}
```
