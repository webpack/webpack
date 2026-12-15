## tokenizes: tokens

```
at-keyword[0,2|1,2] semicolon[2,3] at-keyword[3,5|4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] ident[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules[0]: AtRule[0,2] name="x" name[1,2]
  rules[1]: AtRule[3,7] name="y" name[4,5] block[5,7]
  rules[2]: QualifiedRule[7,10] block[8,10]
    prelude: Ident[7,8] value="a"
```

## prints {"mode":"beautify"}: code

```
@x;
@y {
}
a {
}

```

## prints {"mode":"minify"}: code

```
@x;@y{}
```

## prints {"visit":{"types":["AtRule","QualifiedRule"],"fields":["startOf:block","endOf:block"],"exit":false}}: visits

```
AtRule[0,2] startOf:block=-1 endOf:block=-1
AtRule[3,7] startOf:block=5 endOf:block=7
QualifiedRule[7,10] startOf:block=8 endOf:block=10
```

## prints {"mode":"copy"}: code

```
@x;@y{}a{}
```
