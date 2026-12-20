## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,22] whitespace[22,23] ident[23,35] whitespace[35,36] ident[36,41] whitespace[41,42] ident[42,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="text-decoration" name[2,17] value[18,46]
      value[0]: Ident[18,22] value="none"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,35] value="currentcolor"
      value[3]: Whitespace[35,36] value=" "
      value[4]: Ident[36,41] value="solid"
      value[5]: Whitespace[41,42] value=" "
      value[6]: Ident[42,46] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: none currentcolor solid auto;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:none}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:none currentcolor solid auto}
```
