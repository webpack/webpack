## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,15|4,14] right-square-bracket[15,16] comma[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
length 479, sha256 367d09a6e1aeb2db
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[19,26]
    prelude[0]: SimpleBlock[0,16] value="["
      value[0]: Ident[1,2] value="b"
      value[1]: Delim[2,3] value="="
      value[2]: String[
…
elude[2]: Delim[17,18] value="."
    prelude[3]: Ident[18,19] value="b"
    declarations: Declaration[20,25] name="top" name[20,23] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
"[b=\"x\\\r\n],.z,[\"],\n.b {\n  top: 0;\n}\n"
```

## prints {"mode":"minify"}: code

```
".b,[b=\"x\\\r\n],.z,[\"]{top:0}"
```

## prints {"mode":"copy"}: code

```
"[b=\"x\\\r\n],.z,[\"],.b{top:0}"
```
