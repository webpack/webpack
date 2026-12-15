## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,5|2,4] delim[5,6] ident[6,10] comma[10,11] delim[11,12] ident[12,16] right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,17] name="is" name[2,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,10] value="gone"
      value[2]: Comma[10,11] value=","
      value[3]: Delim[11,12] value="."
      value[4]: Ident[12,16] value="kept"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
a:is(.gone, .kept) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:is(.gone,.kept){color:red}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
a:is(.gone,.kept){color:red}
```

## prints {"mode":"copy"}: code

```
a:is(.gone,.kept){color:red}
```
