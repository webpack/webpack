## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] string[5,33|6,32] right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,38] block[35,38]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,34] name="not" name[1,4]
      value: String[5,33] value=".public/basics/positioning" value[6,32]
    prelude[2]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(".public/basics/positioning") {}
```

## prints {"mode":"copy"}: code

```
:not(".public/basics/positioning") {
}

```
