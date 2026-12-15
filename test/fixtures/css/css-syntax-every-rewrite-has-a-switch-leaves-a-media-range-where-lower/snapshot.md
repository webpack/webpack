## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,13|8,11|11,13]integer delim[13,14] delim[14,15] ident[15,20] delim[20,21] delim[21,22] dimension[22,27|22,25|25,27]integer right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[28,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,28] value="("
      value[0]: Dimension[8,13] name="px" value=400 integer name[11,13] value[8,11]
      value[1]: Delim[13,14] value="<"
      value[2]: Delim[14,15] value="="
      value[3]: Ident[15,20] value="width"
      value[4]: Delim[20,21] value="<"
      value[5]: Delim[21,22] value="="
      value[6]: Dimension[22,27] name="px" value=700 integer name[25,27] value[22,25]
    rules: QualifiedRule[29,41] block[30,41]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
        value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (400px<=width<=700px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (400px<=width<=700px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]},"transforms":{"lowerUnsupported":false}}: code

```
@media (400px<=width<=700px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (400px<=width<=700px){a{color:red}}
```
