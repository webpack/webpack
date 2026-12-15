## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,9|5,8] ident[9,10] colon[10,11] ident[11,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,17] name="has" name[5,8]
      value[0]: Ident[9,10] value="a"
      value[1]: Colon[10,11] value=":"
      value[2]: Ident[11,16] value="hover"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:has(a:hover) {
}

```

## prints {"mode":"copy"}: code

```
.foo:has(a:hover) {}
```
