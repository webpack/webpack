## tokenizes: tokens

```
delim[0,1] ident[1,6] comment[6,19|8,17|6,8]/* colon[19,20] function[20,23|20,22] ident[23,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[26,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Colon[19,20] value=":"
    prelude[3]: Function[20,25] name="is" name[20,22]
      value: Ident[23,24] value="a"
    prelude[4]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
.class/* comment */:is(a) {
}

```

## prints {"mode":"copy"}: code

```
.class/* comment */:is(a) {}
```
