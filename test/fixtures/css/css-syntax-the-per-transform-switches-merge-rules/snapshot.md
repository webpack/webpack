## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,12] block[7,12]
    prelude: Ident[6,7] value="b"
    declarations: Declaration[8,11] name="x" name[8,9] value[10,11]
      value: Number[10,11] value=1 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
b {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
a,b{x:1}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
a{x:1}b{x:1}
```

## prints {"mode":"copy"}: code

```
a{x:1}b{x:1}
```
