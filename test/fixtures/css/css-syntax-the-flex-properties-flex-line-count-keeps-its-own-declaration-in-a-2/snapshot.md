## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,23] semicolon[23,24] ident[24,33] colon[33,34] ident[34,38] semicolon[38,39] ident[39,54] colon[54,55] number[55,56]integer right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="flex-direction" name[2,16] value[17,23]
      value: Ident[17,23] value="column"
    declarations[1]: Declaration[24,38] name="flex-wrap" name[24,33] value[34,38]
      value: Ident[34,38] value="wrap"
    declarations[2]: Declaration[39,56] name="flex-line-count" name[39,54] value[55,56]
      value: Number[55,56] value=2 integer value[55,56]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-direction: column;
  flex-wrap: wrap;
  flex-line-count: 2;
}

```

## prints {"mode":"minify"}: code

```
a{flex-flow:column wrap;flex-line-count:2}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
a{flex-flow:column wrap;flex-line-count:2}
```

## prints {"mode":"copy"}: code

```
a{flex-direction:column;flex-wrap:wrap;flex-line-count:2}
```
