## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,16|8,14|14,16]number delim[16,17] delim[17,18] ident[18,23] delim[23,24] delim[24,25] dimension[25,33|25,31|31,33]number right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="media" name[1,6] block[34,48]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,34] value="("
      value[0]: Dimension[8,16] name="px" value=480 name[14,16] value[8,14]
      value[1]: Delim[16,17] value="<"
      value[2]: Delim[17,18] value="="
      value[3]: Ident[18,23] value="width"
      value[4]: Delim[23,24] value="<"
      value[5]: Delim[24,25] value="="
      value[6]: Dimension[25,33] name="px" value=768.5 name[31,33] value[25,31]
    rules: QualifiedRule[35,47] block[36,47]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
        value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (0480.0px<=width<=768.50px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (480px<=width<=768.5px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
@media (min-width:480px) and (max-width:768.5px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (0480.0px<=width<=768.50px){a{color:red}}
```
