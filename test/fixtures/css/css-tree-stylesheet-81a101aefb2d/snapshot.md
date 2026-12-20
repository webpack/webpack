## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,9] colon[9,10] ident[10,11] whitespace[11,12] right-curly-bracket[12,13] whitespace[13,15] at-keyword[15,20|16,20] semicolon[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Ident[0,1] value="s"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[8,12] name="p" name[8,9] value[10,11]
      value: Ident[10,11] value="v"
  rules[1]: AtRule[15,20] name="test" name[16,20]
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
s {
    p:v
}

@test;
```
