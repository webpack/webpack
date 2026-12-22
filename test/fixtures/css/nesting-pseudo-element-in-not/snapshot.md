## tokenizes: tokens

```
delim[0,1] ident[1,7] comma[7,8] colon[8,9] function[9,13|9,12] colon[13,14] colon[14,15] ident[15,21] right-parenthesis[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] function[37,41|37,40] number[41,42]integer comma[42,43] number[43,44]integer comma[44,45] number[45,46]integer right-parenthesis[46,47] right-curly-bracket[47,48] right-curly-bracket[48,49] whitespace[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,49] block[22,49]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="parent"
    prelude[2]: Comma[7,8] value=","
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Function[9,22] name="not" name[9,12]
      value[0]: Colon[13,14] value=":"
      value[1]: Colon[14,15] value=":"
      value[2]: Ident[15,21] value="before"
    rules: QualifiedRule[23,48] block[30,48]
      prelude[0]: Delim[23,24] value="."
      prelude[1]: Ident[24,30] value="target"
      declarations: Declaration[31,47] name="color" name[31,36] value[37,47]
        value: Function[37,47] name="rgb" name[37,40]
          value[0]: Number[41,42] value=1 integer value[41,42]
          value[1]: Comma[42,43] value=","
          value[2]: Number[43,44] value=2 integer value[43,44]
          value[3]: Comma[44,45] value=","
          value[4]: Number[45,46] value=3 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
.parent,
:not(::before) {
  .target {
    color: rgb(1, 2, 3);
  }
}

```

## prints {"mode":"minify"}: code

```
.parent,:not(:before){.target{color:#010203}}
```

## prints {"mode":"copy"}: code

```
.parent,:not(::before){.target{color:rgb(1,2,3)}}

```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:not(:not(.parent,:not(:before))) .target{color:#010203}
```
