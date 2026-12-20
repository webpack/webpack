## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] percentage[27,30|27,29]integer whitespace[30,31] right-curly-bracket[31,32] semicolon[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="shape-image-threshold" name[4,25] value[27,30]
      value: Percentage[27,30] value=50 integer value[27,29]
```

## parses: errors

```
error[33,33]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  shape-image-threshold: 50%;
}

```

## prints {"mode":"minify"}: code

```
a{shape-image-threshold:.5}
```

## prints {"mode":"copy"}: code

```
a { shape-image-threshold: 50% };
```
