## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[6,9] block[7,9]
    prelude: Ident[6,7] value="a"
```

## parses: errors

```
error[9,9]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  b: 1;
}
a {
  b;
}

```

## prints {"mode":"minify"}: code

```
a{b:1;b}
```

## prints {"mode":"copy"}: code

```
a{b:1}a{b
```
