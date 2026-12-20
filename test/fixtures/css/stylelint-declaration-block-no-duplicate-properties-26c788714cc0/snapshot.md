## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] string[13,18|14,17] semicolon[18,19] whitespace[19,20] ident[20,27] colon[27,28] whitespace[28,29] string[29,34|30,33] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,18] name="content" name[4,11] value[13,18]
      value: String[13,18] value="foo" value[14,17]
    declarations[1]: Declaration[20,34] name="content" name[20,27] value[29,34]
      value: String[29,34] value="bar" value[30,33]
```

## prints {"mode":"beautify"}: code

```
p {
  content: "foo";
  content: "bar";
}

```

## prints {"mode":"minify"}: code

```
p{content:"foo";content:"bar"}
```

## prints {"mode":"copy"}: code

```
p { content: "foo"; content: "bar"; }
```
