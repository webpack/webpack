## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] function[5,8|5,7] ident[8,9] right-parenthesis[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="f"
```

## parses: errors

```
warning[10,11]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.f {
  &:is(a);
}

```

## prints {"mode":"minify"}: code

```
.f{&:is(a)}
```

## prints {"mode":"copy"}: code

```
.f{&:is(a)}
```
