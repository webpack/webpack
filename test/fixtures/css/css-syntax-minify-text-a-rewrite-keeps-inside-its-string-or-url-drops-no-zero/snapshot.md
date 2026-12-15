## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] function[13,23|13,22] string[23,32|24,31] right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,33] name="transform" name[3,12] value[13,33]
      value: Function[13,33] name="translate" name[13,22]
        value: String[23,32] value="a 0px b" value[24,31]
```

## prints {"mode":"beautify"}: code

```
.b {
  transform: translate("a 0px b");
}

```

## prints {"mode":"minify"}: code

```
.b{transform:translate("a 0px b")}
```

## prints {"mode":"copy"}: code

```
.b{transform:translate("a 0px b")}
```
