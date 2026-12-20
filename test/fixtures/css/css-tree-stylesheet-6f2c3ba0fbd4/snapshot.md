## tokenizes: tokens

```
ident[0,2] left-curly-bracket[2,3] ident[3,5] colon[5,6] ident[6,8] right-curly-bracket[8,9] ident[9,11] left-curly-bracket[11,12] ident[12,14] colon[14,15] ident[15,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,9] block[2,9]
    prelude: Ident[0,2] value="s0"
    declarations: Declaration[3,8] name="p0" name[3,5] value[6,8]
      value: Ident[6,8] value="v0"
  rules[1]: QualifiedRule[9,18] block[11,18]
    prelude: Ident[9,11] value="s1"
    declarations: Declaration[12,17] name="p1" name[12,14] value[15,17]
      value: Ident[15,17] value="v1"
```

## prints {"mode":"beautify"}: code

```
s0 {
  p0: v0;
}
s1 {
  p1: v1;
}

```

## prints {"mode":"minify"}: code

```
s0{p0:v0}s1{p1:v1}
```

## prints {"mode":"copy"}: code

```
s0{p0:v0}s1{p1:v1}
```
