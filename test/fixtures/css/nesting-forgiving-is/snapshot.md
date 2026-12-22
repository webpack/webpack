## tokenizes: tokens

```
delim[0,1] ident[1,7] comma[7,8] colon[8,9] function[9,12|9,11] delim[12,13] ident[13,18] comma[18,19] colon[19,20] ident[20,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] function[39,43|39,42] number[43,44]integer comma[44,45] number[45,46]integer comma[46,47] number[47,48]integer right-parenthesis[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] whitespace[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,51] block[24,51]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="parent"
    prelude[2]: Comma[7,8] value=","
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Function[9,24] name="is" name[9,11]
      value[0]: Delim[12,13] value="."
      value[1]: Ident[13,18] value="other"
      value[2]: Comma[18,19] value=","
      value[3]: Colon[19,20] value=":"
      value[4]: Ident[20,23] value="bad"
    rules: QualifiedRule[25,50] block[32,50]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,32] value="target"
      declarations: Declaration[33,49] name="color" name[33,38] value[39,49]
        value: Function[39,49] name="rgb" name[39,42]
          value[0]: Number[43,44] value=1 integer value[43,44]
          value[1]: Comma[44,45] value=","
          value[2]: Number[45,46] value=2 integer value[45,46]
          value[3]: Comma[46,47] value=","
          value[4]: Number[47,48] value=3 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
.parent,
:is(.other, :bad) {
  .target {
    color: rgb(1, 2, 3);
  }
}

```

## prints {"mode":"minify"}: code

```
.parent,:is(.other,:bad){.target{color:#010203}}
```

## prints {"mode":"copy"}: code

```
.parent,:is(.other,:bad){.target{color:rgb(1,2,3)}}

```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:is(.parent,:is(.other,:bad)) .target{color:#010203}
```
