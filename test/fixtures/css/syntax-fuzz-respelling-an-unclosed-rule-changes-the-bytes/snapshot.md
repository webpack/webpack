## tokenizes: tokens

```
number[0,2]number left-curly-bracket[2,3] ident[3,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
  rules: QualifiedRule[0,4] block[2,4]
    prelude: Number[0,2] value=0 value[0,2]
```

## parses: errors

```
error[4,4]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
.0 {
  a;
}

```

## prints {"mode":"minify"}: code

```
.0{a}
```

## prints {"mode":"copy"}: code

```
.0{a
```
