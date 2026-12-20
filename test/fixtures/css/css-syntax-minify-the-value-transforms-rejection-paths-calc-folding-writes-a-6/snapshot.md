## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] function[18,23|18,22] number[23,25]integer delim[25,26] number[26,27]integer right-parenthesis[27,28] right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="transform" name[2,11] value[12,29]
      value: Function[12,29] name="scale" name[12,17]
        value: Function[18,28] name="calc" name[18,22]
          value[0]: Number[23,25] value=-1 integer value[23,25]
          value[1]: Delim[25,26] value="/"
          value[2]: Number[26,27] value=3 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(calc(-1/3));
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(calc(-1/3))}
```

## prints {"mode":"copy"}: code

```
a{transform:scale(calc(-1/3))}
```
