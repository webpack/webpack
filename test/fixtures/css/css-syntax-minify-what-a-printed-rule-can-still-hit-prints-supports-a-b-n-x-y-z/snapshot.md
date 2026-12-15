## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] warning[16,17]:newline-in-string bad-string[14,16|15,16] whitespace[16,17] right-parenthesis[17,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] ident[24,25] right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="supports" name[1,9] block[19,27]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,19] value="("
      value: SimpleBlock[11,18] value="("
        value[0]: Ident[12,13] value="a"
        value[1]: Colon[13,14] value=":"
        value[2]: BadString[14,16] value="\"b" value[15,16]
        value[3]: Whitespace[16,17] value="\n"
    rules: QualifiedRule[20,26] block[21,26]
      prelude: Ident[20,21] value="x"
      declarations: Declaration[22,25] name="y" name[22,23] value[24,25]
        value: Ident[24,25] value="z"
```

## parses: errors

```
warning[16,17]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
@supports ((a: "b
)) {
  x {
    y: z;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports((a:"b
)){x{y:z}}
```

## prints {"mode":"copy"}: code

```
@supports ((a:"b
)){x{y:z}}
```
