## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
  rules[1]: QualifiedRule[6,13] block[7,13]
    prelude: Ident[6,7] value="a"
    declarations: Declaration[9,12] name="b" name[9,10] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
```

## parses: errors

```
warning[5,6]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  :1;
}
a {
  b: 1;
}

```

## prints {"mode":"minify"}: code

```
a{:1;b:1}
```

## prints {"mode":"copy"}: code

```
a{ :1}a{ b:1}
```
