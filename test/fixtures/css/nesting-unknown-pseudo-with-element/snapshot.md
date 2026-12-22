## tokenizes: tokens

```
delim[0,1] ident[1,7] comma[7,8] colon[8,9] ident[9,16] comma[16,17] delim[17,18] ident[18,19] colon[19,20] colon[20,21] ident[21,27] left-curly-bracket[27,28] delim[28,29] ident[29,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] function[42,46|42,45] number[46,47]integer comma[47,48] number[48,49]integer comma[49,50] number[50,51]integer right-parenthesis[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] whitespace[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,54] block[27,54]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="parent"
    prelude[2]: Comma[7,8] value=","
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Ident[9,16] value="unknown"
    prelude[5]: Comma[16,17] value=","
    prelude[6]: Delim[17,18] value="."
    prelude[7]: Ident[18,19] value="z"
    prelude[8]: Colon[19,20] value=":"
    prelude[9]: Colon[20,21] value=":"
    prelude[10]: Ident[21,27] value="before"
    rules: QualifiedRule[28,53] block[35,53]
      prelude[0]: Delim[28,29] value="."
      prelude[1]: Ident[29,35] value="target"
      declarations: Declaration[36,52] name="color" name[36,41] value[42,52]
        value: Function[42,52] name="rgb" name[42,45]
          value[0]: Number[46,47] value=1 integer value[46,47]
          value[1]: Comma[47,48] value=","
          value[2]: Number[48,49] value=2 integer value[48,49]
          value[3]: Comma[49,50] value=","
          value[4]: Number[50,51] value=3 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
.parent,
:unknown,
.z::before {
  .target {
    color: rgb(1, 2, 3);
  }
}

```

## prints {"mode":"minify"}: code

```
.parent,.z:before,:unknown{.target{color:#010203}}
```

## prints {"mode":"copy"}: code

```
.parent,:unknown,.z::before{.target{color:rgb(1,2,3)}}

```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:not(:not(.parent,.z:before,:unknown)) .target{color:#010203}
```
