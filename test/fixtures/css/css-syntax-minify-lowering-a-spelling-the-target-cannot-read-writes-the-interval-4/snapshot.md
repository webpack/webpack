## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] comment[10,14|12,12|10,12]/* left-parenthesis[14,15] dimension[15,18|15,16|16,18]integer delim[18,19] delim[19,20] ident[20,25] delim[25,26] delim[26,27] dimension[27,30|27,28|28,30]integer right-parenthesis[30,31] left-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="media" name[1,6] block[31,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: SimpleBlock[14,31] value="("
      value[0]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
      value[1]: Delim[18,19] value="<"
      value[2]: Delim[19,20] value="="
      value[3]: Ident[20,25] value="width"
      value[4]: Delim[25,26] value="<"
      value[5]: Delim[26,27] value="="
      value[6]: Dimension[27,30] name="px" value=2 integer name[28,30] value[27,28]
    rules: QualifiedRule[32,44] block[33,44]
      prelude: Ident[32,33] value="a"
      declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
        value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
@media not/**/(1px<=width<=2px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media not/**/(1px<=width<=2px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media not/**/((min-width:1px) and (max-width:2px)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media not/**/(1px<=width<=2px){a{color:red}}
```
