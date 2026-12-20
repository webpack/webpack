## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] error[4,4]:eof-in-comment comment[2,4|4,4|2,4]/* end=4
```

## parses: tree

```
Stylesheet[0,4]
  rules: QualifiedRule[0,4] block[0,4]
```

## parses: errors

```
error[4,4]:eof-in-comment error[4,4]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
 {
  y/**/;
}

```

## prints {"mode":"minify"}: code

```
{y/**/}
```

## prints {"mode":"copy"}: code

```
{y/*
```
