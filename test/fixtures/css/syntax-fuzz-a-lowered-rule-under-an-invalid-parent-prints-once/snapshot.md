## tokenizes: tokens

```
semicolon[0,1] left-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[1,5]
    prelude: Semicolon[0,1] value=";"
    rules: QualifiedRule[2,5] block[3,5]
      prelude: Ident[2,3] value="a"
```

## parses: errors

```
error[5,5]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
; {
  a {
    a;
  }
}

```

## prints {"mode":"minify"}: code

```
;{a{a}}
```

## prints {"mode":"copy"}: code

```
;{a{a
```
