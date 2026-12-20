## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] hash[5,12|6,12] string[12,20|13,19] right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: SimpleBlock[4,21] value="("
        value[0]: Hash[5,12] value="123456" name[6,12]
        value[1]: String[12,20] value="string" value[13,19]
```

## prints {"mode":"beautify"}: code

```
a {
  p: (#123456"string");
}

```

## prints {"mode":"minify"}: code

```
a{p:(#123456"string")}
```

## prints {"mode":"copy"}: code

```
a{p:(#123456"string")}
```
