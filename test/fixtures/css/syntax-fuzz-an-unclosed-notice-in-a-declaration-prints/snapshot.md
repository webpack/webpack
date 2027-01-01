## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,7] error[10,10]:eof-in-comment comment[7,10|9,10|7,9]/* end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[5,10]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="-a-a"
```

## parses: errors

```
error[10,10]:eof-in-comment error[10,10]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
:-a-a {
  a/*!*/;
}

```

## prints {"mode":"minify"}: code

```
:-a-a{a/*!*/}
```

## prints {"mode":"copy"}: code

```
:-a-a{a/*!
```
