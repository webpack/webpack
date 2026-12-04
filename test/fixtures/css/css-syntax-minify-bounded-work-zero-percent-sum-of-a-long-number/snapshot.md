## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] function[13,23|13,22] function[23,28|23,27] percentage[28,30|28,29]integer whitespace[30,31] delim[31,32] whitespace[32,33] number[33,200033]integer right-parenthesis[200033,200034] comma[200034,200035] number[200035,200036]integer right-parenthesis[200036,200037] right-curly-bracket[200037,200038] end=200038
```

## parses: tree

```
length 758, sha256 0d249ece2052b9f1
Stylesheet[0,200038]
  rules: QualifiedRule[0,200038] block[2,200038]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,200037] name="transform"
…

          value[4]: Number[33,200033] value=null integer value[33,200033]
        value[1]: Comma[200034,200035] value=","
        value[2]: Number[200035,200036] value=0 integer value[200035,200036]
```

## prints {"mode":"minify"}: code

```
length 200036, sha256 08bcb39d24f1e7ed
.a{transform:translate(calc(0% + 11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
…
11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111))}
```
