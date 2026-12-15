## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,8] block[7,8]
    prelude: Ident[6,7] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a {
}

```

## prints {"mode":"minify"}: code

```
a{b:c}
```

## prints {"environment":{"browsers":["firefox 120"]},"transforms":{"removeDeadRules":false},"mode":"minify"}: code

```
a{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{
```
