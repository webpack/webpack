## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] function[5,8|5,7] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[2,8]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="f"
```

## parses: errors

```
error[8,8]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
.f {
  &:is();
}

```

## prints {"mode":"minify"}: code

```
.f{&:is()}
```

## prints {"mode":"copy"}: code

```
.f{&:is(
```
