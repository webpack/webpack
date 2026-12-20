## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,4] colon[4,5] left-curly-bracket[5,6] ident[6,7] right-curly-bracket[7,8] whitespace[8,9] ident[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,8] block[5,8]
      prelude[0]: Ident[2,4] value="x-"
      prelude[1]: Colon[4,5] value=":"
```

## parses: errors

```
warning[7,8]:unexpected-right-curly-bracket warning[10,11]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  x-: {
    b;
  }
  c;
}

```

## prints {"mode":"minify"}: code

```
a{x-:{b}c}
```

## prints {"mode":"copy"}: code

```
a{x-:{b} c}
```
