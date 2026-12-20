## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-parenthesis[11,12] dimension[12,15|12,13|13,15]integer delim[15,16] delim[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[28,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: SimpleBlock[11,28] value="("
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Delim[15,16] value="<"
      value[2]: Delim[16,17] value="="
      value[3]: Ident[17,22] value="width"
      value[4]: Delim[22,23] value="<"
      value[5]: Delim[23,24] value="="
      value[6]: Dimension[24,27] name="px" value=2 integer name[25,27] value[24,25]
    rules: QualifiedRule[29,41] block[30,41]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
        value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@media not (1px<=width<=2px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media not (1px<=width<=2px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media not ((min-width:1px) and (max-width:2px)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media not (1px<=width<=2px){a{color:red}}
```
