## tokenizes: tokens

```
comment[0,19|2,17|0,2]/* whitespace[19,20] hash[20,27|21,27]# whitespace[27,28] left-curly-bracket[28,29] whitespace[29,34] comment[34,61|36,59|34,36]/* whitespace[61,66] ident[66,71] colon[71,72] whitespace[72,73] ident[73,76] semicolon[76,77] whitespace[77,78] right-curly-bracket[78,79] whitespace[79,81] at-keyword[81,87|82,87] whitespace[87,88] ident[88,92] whitespace[92,93] ident[93,99] whitespace[99,100] ident[100,103] whitespace[103,104] left-parenthesis[104,105] ident[105,114] colon[114,115] whitespace[115,116] dimension[116,121|116,119|119,121]integer right-parenthesis[121,122] whitespace[122,123] left-curly-bracket[123,124] whitespace[124,129] comment[129,156|131,154|129,131]/* whitespace[156,161] ident[161,165] whitespace[165,166] left-curly-bracket[166,167] whitespace[167,176] ident[176,192] colon[192,193] whitespace[193,194] ident[194,203] semicolon[203,204] whitespace[204,205] comment[205,220|207,218|205,207]/* whitespace[220,229] ident[229,234] colon[234,235] whitespace[235,236] ident[236,239] semicolon[239,240] whitespace[240,241] comment[241,256|243,254|241,243]/* whitespace[256,261] right-curly-bracket[261,262] whitespace[262,263] right-curly-bracket[263,264] whitespace[264,265] end=265
```

## parses: tree

```
Stylesheet[19,265]
  rules[0]: QualifiedRule[20,79] block[28,79]
    prelude[0]: Hash[20,27] value="header" id name[21,27]
    prelude[1]: Whitespace[27,28] value=" "
    declarations: Declaration[66,76] name="color" name[66,71] value[73,76]
      value: Ident[73,76] value="red"
  rules[1]: AtRule[81,264] name="media" name[82,87] block[123,264]
    prelude[0]: Whitespace[87,88] value=" "
    prelude[1]: Ident[88,92] value="only"
    prelude[2]: Whitespace[92,93] value=" "
    prelude[3]: Ident[93,99] value="screen"
    prelude[4]: Whitespace[99,100] value=" "
    prelude[5]: Ident[100,103] value="and"
    prelude[6]: Whitespace[103,104] value=" "
    prelude[7]: SimpleBlock[104,122] value="("
      value[0]: Ident[105,114] value="max-width"
      value[1]: Colon[114,115] value=":"
      value[2]: Whitespace[115,116] value=" "
      value[3]: Dimension[116,121] name="px" value=600 integer name[119,121] value[116,119]
    prelude[8]: Whitespace[122,123] value=" "
    rules: QualifiedRule[161,262] block[166,262]
      prelude[0]: Ident[161,165] value="body"
      prelude[1]: Whitespace[165,166] value=" "
      declarations[0]: Declaration[176,203] name="background-color" name[176,192] value[194,203]
        value: Ident[194,203] value="lightblue"
      declarations[1]: Declaration[229,239] name="color" name[229,234] value[236,239]
        value: Ident[236,239] value="red"
```

## prints {"mode":"beautify"}: code

```
/*
 * Comment 1
 */
#header {
  /*
     * Comment 2
     */
  color: red;
}

@media only screen and (max-width: 600px) {
  /*
     * Comment 3
     */
  body {
    background-color: lightblue; /* Comment 4 */
    color: red; /* Comment 5 */
  }
}

```

## prints {"mode":"minify"}: code

```
#header{color:red}@media only screen and (width<=600px){body{color:red;background-color:#add8e6}}
```

## prints {"mode":"copy"}: code

```
/*
 * Comment 1
 */
#header {
    /*
     * Comment 2
     */
    color: red;
}

@media only screen and (max-width: 600px) {
    /*
     * Comment 3
     */
    body {
        background-color: lightblue; /* Comment 4 */
        color: red; /* Comment 5 */
    }
}

```
