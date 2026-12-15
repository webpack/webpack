## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] comment[4,11|6,9|4,6]/* end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
```

## parses: errors

```
error[11,11]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  !x/* c */;
}

```

## prints {"mode":"minify"}: code

```
a{!x/* c */}
```

## prints {"mode":"copy"}: code

```
a{!x/* c */
```
