## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] ident[10,13] whitespace[13,14] comment[14,25|16,23|14,16]/* whitespace[25,26] comment[26,38|28,36|26,28]/* whitespace[38,39] comment[39,50|41,48|39,41]/* semicolon[50,51] whitespace[51,52] ident[52,57] colon[57,58] dimension[58,61|58,59|59,61]integer whitespace[61,62] comment[62,72|64,70|62,64]/* whitespace[72,73] comment[73,94|75,92|73,75]/* semicolon[94,95] whitespace[95,96] ident[96,107] colon[107,108] string[108,123|109,122] whitespace[123,124] comment[124,135|126,133|124,126]/* whitespace[135,136] comment[136,148|138,146|136,138]/* semicolon[148,149] whitespace[149,150] ident[150,155] colon[155,156] ident[156,159] delim[159,160] ident[160,169] comment[169,180|171,178|169,171]/* semicolon[180,181] whitespace[181,182] ident[182,187] colon[187,188] dimension[188,191|188,189|189,191]integer whitespace[191,192] delim[192,193] comment[193,206|195,204|193,195]/* ident[206,215] comment[215,226|217,224|215,217]/* semicolon[226,227] whitespace[227,228] ident[228,233] colon[233,234] whitespace[234,235] comment[235,246|237,244|235,237]/* whitespace[246,248] ident[248,249] whitespace[249,250] comment[250,262|252,260|250,252]/* semicolon[262,263] whitespace[263,264] right-curly-bracket[264,265] whitespace[265,266] end=266
```

## parses: tree

```
Stylesheet[0,266]
  rules: QualifiedRule[0,265] block[2,265]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,50] name="color" name[4,9] value[10,13]
      value: Ident[10,13] value="red"
    declarations[1]: Declaration[52,94] name="width" name[52,57] value[58,61]
      value: Dimension[58,61] name="px" value=1 integer name[59,61] value[58,59]
    declarations[2]: Declaration[96,148] name="font-family" name[96,107] value[108,123]
      value: String[108,123] value="a:b/* text */" value[109,122]
    declarations[3]: Declaration[150,180] name="color" important name[150,155] value[156,159]
      value: Ident[156,159] value="red"
    declarations[4]: Declaration[182,226] name="width" important name[182,187] value[188,191]
      value: Dimension[188,191] name="px" value=1 integer name[189,191] value[188,189]
    declarations[5]: Declaration[228,262] name="--raw" name[228,233] value[248,249]
      value: Ident[248,249] value="X"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red /* first */ /* second */ /* third */;
  width: 1px /* size */ /* another comment */;
  font-family: "a:b/* text */" /* first */ /* second */;
  color: red !important/* after */;
  width: 1px !/* between */important/* after */;
  --raw: /* first */  X /* second */;
}

```

## prints {"mode":"minify"}: code

```
a{color:red!important;--raw:X;width:1px!important;font-family:"a:b/* text */"}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
a {
  color: red
    /* first */ /* second */ /* third */;
  width: 1px
    /* size */ /* another comment */;
  font-family: "a:b/* text */"
    /* first */ /* second */;
  color: red !important/* after */;
  width: 1px !/* between */important/* after */;
  --raw: /* first */  X /* second */;
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    color: red
        /* first */ /* second */
        /* third */;
    width: 1px
        /* size */ /* another comment */;
    font-family: "a:b/* text */"
        /* first */ /* second */;
    color: red !important/* after */;
    width: 1px !/* between */important/* after */;
    --raw: /* first */  X /* second */;
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a {
  color: red;
  width: 1px;
  font-family: "a:b/* text */";
  color: red !important;
  width: 1px !important;
  --raw: X;
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{color:red!important;--raw:X;width:1px!important;font-family:"a:b/* text */"}
```

## prints {"mode":"copy"}: code

```
a {
color:red /* first */
/* second */
/* third */;
width:1px /* size */
/* another comment */;
font-family:"a:b/* text */" /* first */
/* second */;
color:red!important/* after */;
width:1px !/* between */important/* after */;
--raw: /* first */  X /* second */;
}

```
