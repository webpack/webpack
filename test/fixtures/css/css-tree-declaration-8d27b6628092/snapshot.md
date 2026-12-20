## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] delim[3,4] colon[4,5] whitespace[5,6] number[6,7]integer right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
warning[7,8]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  //: 1;
}

```

## prints {"mode":"minify"}: code

```
a{//: 1}
```

## prints {"mode":"copy"}: code

```
a{//: 1}
```
