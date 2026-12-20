## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] function[5,8|5,7] ident[8,9] whitespace[9,10] error[14,14]:eof-in-comment comment[10,14|12,14|10,12]/* end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[2,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="f"
```

## parses: errors

```
error[14,14]:eof-in-comment error[14,14]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
.f {
  &:is(a /* c*/);
}

```

## prints {"mode":"minify"}: code

```
.f{&:is(a /* c*/)}
```

## prints {"mode":"copy"}: code

```
.f{&:is(a /* c
```
