## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] at-keyword[6,11|7,11] semicolon[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="s"
    declarations: Declaration[2,5] name="p" name[2,3] value[4,5]
      value: Ident[4,5] value="v"
  rules[1]: AtRule[6,11] name="test" name[7,11]
```

## prints {"mode":"beautify"}: code

```
s {
  p: v;
}
@test;

```

## prints {"mode":"minify"}: code

```
s{p:v}@test;
```

## prints {"mode":"copy"}: code

```
s{p:v}@test;
```
