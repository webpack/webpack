## tokenizes: tokens

```
delim[0,1] ident[1,7] comma[7,8] colon[8,9] function[9,13|9,12] colon[13,14] ident[14,17] right-parenthesis[17,18] left-curly-bracket[18,19] delim[19,20] ident[20,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] function[33,37|33,36] number[37,38]integer comma[38,39] number[39,40]integer comma[40,41] number[41,42]integer right-parenthesis[42,43] right-curly-bracket[43,44] right-curly-bracket[44,45] whitespace[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,45] block[18,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="parent"
    prelude[2]: Comma[7,8] value=","
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Function[9,18] name="not" name[9,12]
      value[0]: Colon[13,14] value=":"
      value[1]: Ident[14,17] value="bad"
    rules: QualifiedRule[19,44] block[26,44]
      prelude[0]: Delim[19,20] value="."
      prelude[1]: Ident[20,26] value="target"
      declarations: Declaration[27,43] name="color" name[27,32] value[33,43]
        value: Function[33,43] name="rgb" name[33,36]
          value[0]: Number[37,38] value=1 integer value[37,38]
          value[1]: Comma[38,39] value=","
          value[2]: Number[39,40] value=2 integer value[39,40]
          value[3]: Comma[40,41] value=","
          value[4]: Number[41,42] value=3 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
.parent,
:not(:bad) {
  .target {
    color: rgb(1, 2, 3);
  }
}

```

## prints {"mode":"minify"}: code

```
.parent,:not(:bad){.target{color:#010203}}
```

## prints {"mode":"copy"}: code

```
.parent,:not(:bad){.target{color:rgb(1,2,3)}}

```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:not(:not(.parent,:not(:bad))) .target{color:#010203}
```
