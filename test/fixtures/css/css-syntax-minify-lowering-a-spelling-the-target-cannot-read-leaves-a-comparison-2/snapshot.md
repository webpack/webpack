## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,13|8,11|11,13]integer delim[13,14] delim[14,15] ident[15,20] delim[20,21] dimension[21,26|21,24|24,26]integer right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[27,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,27] value="("
      value[0]: Dimension[8,13] name="px" value=480 integer name[11,13] value[8,11]
      value[1]: Delim[13,14] value="<"
      value[2]: Delim[14,15] value="="
      value[3]: Ident[15,20] value="width"
      value[4]: Delim[20,21] value="<"
      value[5]: Dimension[21,26] name="px" value=768 integer name[24,26] value[21,24]
    rules: QualifiedRule[28,40] block[29,40]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (480px<=width<768px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (480px<=width<768px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media (480px<=width<768px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (480px<=width<768px){a{color:red}}
```
