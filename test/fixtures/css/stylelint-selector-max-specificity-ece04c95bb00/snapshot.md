## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,9] right-parenthesis[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,10] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="b"
    prelude[4]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
.a:not(.b) {
}

```

## prints {"mode":"copy"}: code

```
.a:not(.b) {}
```
