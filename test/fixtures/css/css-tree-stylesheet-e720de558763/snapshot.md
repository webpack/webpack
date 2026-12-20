## tokenizes: tokens

```
delim[0,1] ident[1,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] warning[17,18]:newline-in-string bad-string[16,17|17,17] whitespace[17,18] right-curly-bracket[18,19] delim[19,20] ident[20,56] whitespace[56,57] left-curly-bracket[57,58] whitespace[58,61] ident[61,66] colon[66,67] whitespace[67,68] ident[68,71] whitespace[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: QualifiedRule[0,19] block[6,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="first"
    declarations: Declaration[7,18] name="color" name[7,12] value[13,17]
      value[0]: Ident[13,16] value="red"
      value[1]: BadString[16,17] value="\"" value[17,17]
  rules[1]: QualifiedRule[19,73] block[57,73]
    prelude[0]: Delim[19,20] value="."
    prelude[1]: Ident[20,56] value="thisAndAllFollowingRulesGetSwallowed"
    prelude[2]: Whitespace[56,57] value=" "
    declarations: Declaration[61,72] name="color" name[61,66] value[68,71]
      value: Ident[68,71] value="red"
```

## parses: errors

```
warning[17,18]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
.first {
  color: red"
;
}
.thisAndAllFollowingRulesGetSwallowed {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.first{color:red"
}.thisAndAllFollowingRulesGetSwallowed{color:red}
```

## prints {"mode":"copy"}: code

```
.first{color:red"
}.thisAndAllFollowingRulesGetSwallowed {
  color: red
}
```
