## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] error[5,5]:eof-in-comment comment[3,5|5,5|3,5]/* end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[1,5]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
error[5,5]:eof-in-comment error[5,5]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  b/**/;
}

```

## prints {"mode":"minify"}: code

```
a{b/**/}
```

## prints {"mode":"copy"}: code

```
a{b/*
```
