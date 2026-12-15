## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] comment[4,11|6,9|4,6]/* whitespace[11,12] error[16,16]:eof-in-comment comment[12,16|14,16|12,14]/* end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
error[16,16]:eof-in-comment error[16,16]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  !x/* c */ /* d*/;
}

```

## prints {"mode":"minify"}: code

```
a{!x/* c */ /* d*/}
```

## prints {"mode":"copy"}: code

```
a{!x/* c */ /* d
```
