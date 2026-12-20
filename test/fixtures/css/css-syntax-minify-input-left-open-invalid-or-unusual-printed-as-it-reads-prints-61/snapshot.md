## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,13|11,12] right-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,22] error[24,24]:eof-in-string string[22,24|23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="content" name[2,9] value[10,13]
      value: String[10,13] value="x" value[11,12]
  rules[1]: QualifiedRule[14,24] block[15,24]
    prelude: Ident[14,15] value="a"
```

## parses: errors

```
error[24,24]:eof-in-string error[24,24]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  content: "x";
}
a {
  conten"}";
}

```

## prints {"mode":"minify"}: code

```
a{content:"x";conten"}"}
```

## prints {"mode":"copy"}: code

```
a{content:"x"}a{conten"}
```
