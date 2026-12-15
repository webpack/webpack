## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-parenthesis[17,18] ident[18,32] colon[32,33] whitespace[33,34] dimension[34,40|34,37|37,40]integer right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] ident[43,48] whitespace[48,49] left-curly-bracket[49,50] whitespace[50,51] ident[51,60] colon[60,61] whitespace[61,62] dimension[62,66|62,64|64,66]integer whitespace[66,67] right-curly-bracket[67,68] whitespace[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: AtRule[0,70] name="media" name[1,6] block[42,70]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Ident[13,16] value="and"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: SimpleBlock[17,41] value="("
      value[0]: Ident[18,32] value="min-resolution"
      value[1]: Colon[32,33] value=":"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Dimension[34,40] name="dpi" value=300 integer name[37,40] value[34,37]
    prelude[6]: Whitespace[41,42] value=" "
    rules: QualifiedRule[43,68] block[49,68]
      prelude[0]: Ident[43,48] value=" body"
      prelude[1]: Whitespace[48,49] value=" "
      declarations: Declaration[51,67] name="font-size" name[51,60] value[62,66]
        value: Dimension[62,66] name="em" value=13 integer name[64,66] value[62,64]
```

## prints {"mode":"beautify"}: code

```
@media print and (min-resolution: 300dpi) {
   body {
    font-size: 13em;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print and (resolution>=300dpi){ body{font-size:13em}}
```

## prints {"mode":"copy"}: code

```
@media print and (min-resolution: 300dpi) { body { font-size: 13em } }
```
