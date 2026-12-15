## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] function[5,8|5,7] ident[8,9] whitespace[9,10] comment[10,16|12,14|10,12]/* right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="f"
```

## parses: errors

```
warning[17,18]:unexpected-right-curly-bracket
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
.f{&:is(a /* c*/)}
```
