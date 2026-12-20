## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] at-keyword[6,11|7,11] whitespace[11,12] function[12,16|12,15] ident[16,25] right-parenthesis[25,26] semicolon[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[5,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    rules: AtRule[6,26] name="test" name[7,11]
      prelude[0]: Whitespace[11,12] value=" "
      prelude[1]: Function[12,26] name="not" name[12,15]
        value: Ident[16,25] value="something"
```

## prints {"mode":"beautify"}: code

```
.test {
  @test not(something);
}

```

## prints {"mode":"minify"}: code

```
.test{@test not(something)}
```

## prints {"mode":"copy"}: code

```
.test{@test not(something);}
```
