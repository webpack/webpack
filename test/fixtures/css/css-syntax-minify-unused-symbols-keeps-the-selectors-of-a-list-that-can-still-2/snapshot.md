## tokenizes: tokens

```
delim[0,1] ident[1,5] comma[5,6] delim[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,27] left-curly-bracket[27,28] ident[28,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: QualifiedRule[0,22] block[12,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="gone"
    prelude[2]: Comma[5,6] value=","
    prelude[3]: Delim[6,7] value="."
    prelude[4]: Ident[7,12] value="other"
    declarations: Declaration[13,21] name="margin" name[13,19] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
  rules[1]: QualifiedRule[22,38] block[27,38]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,27] value="kept"
    declarations: Declaration[28,37] name="padding" name[28,35] value[36,37]
      value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
.gone,
.other {
  margin: 0;
}
.kept {
  padding: 0;
}

```

## prints {"mode":"minify"}: code

```
.gone,.other{margin:0}.kept{padding:0}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
.other{margin:0}.kept{padding:0}
```

## prints {"mode":"copy"}: code

```
.gone,.other{margin:0}.kept{padding:0}
```
