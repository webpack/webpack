## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] function[5,8|5,7] right-parenthesis[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[2,10]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="f"
```

## parses: errors

```
warning[9,10]:unexpected-right-curly-bracket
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
.f{&:is()}
```
