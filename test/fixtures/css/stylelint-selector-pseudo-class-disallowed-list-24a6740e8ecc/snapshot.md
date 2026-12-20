## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] right-parenthesis[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,7] name="has" name[2,5]
    prelude[3]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
a:has() {
}

```

## prints {"mode":"copy"}: code

```
a:has() {}
```
