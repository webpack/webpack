## tokenizes: tokens

```
whitespace[0,3] comment[3,18|5,16|3,5]/* whitespace[18,26] colon[26,27] ident[27,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,36] comment[36,51|38,49|36,38]/* whitespace[51,54] ident[54,60] whitespace[60,61] colon[61,62] whitespace[62,63] left-curly-bracket[63,64] whitespace[64,67] comment[67,82|69,80|67,69]/* whitespace[82,83] ident[83,88] comment[88,103|90,101|88,90]/* colon[103,104] whitespace[104,105] comment[105,120|107,118|105,107]/* hash[120,124|121,124]# comment[124,139|126,137|124,126]/* semicolon[139,140] comment[140,155|142,153|140,142]/* whitespace[155,158] comment[158,173|160,171|158,160]/* whitespace[173,174] ident[174,183] colon[183,184] whitespace[184,185] dimension[185,189|185,187|187,189]integer semicolon[189,190] whitespace[190,193] comment[193,208|195,206|193,195]/* whitespace[208,211] right-curly-bracket[211,212] semicolon[212,213] whitespace[213,216] comment[216,232|218,230|216,218]/* whitespace[232,233] right-curly-bracket[233,234] whitespace[234,240] comment[240,256|242,254|240,242]/* whitespace[256,257] end=257
```

## parses: tree

```
Stylesheet[0,257]
  rules: QualifiedRule[26,234] block[32,234]
    prelude[0]: Colon[26,27] value=":"
    prelude[1]: Ident[27,31] value="root"
    prelude[2]: Whitespace[31,32] value=" "
    declarations: Declaration[54,212] name="--prop" name[54,60] value[63,212]
      value: SimpleBlock[63,212] value="{"
        value[0]: Whitespace[64,67] value="\n  "
        value[1]: Whitespace[82,83] value="\n"
        value[2]: Ident[83,88] value="color"
        value[3]: Colon[103,104] value=":"
        value[4]: Whitespace[104,105] value=" "
        value[5]: Hash[120,124] value="fff" id name[121,124]
        value[6]: Semicolon[139,140] value=";"
        value[7]: Whitespace[155,158] value="\n  "
        value[8]: Whitespace[173,174] value="\n"
        value[9]: Ident[174,183] value="font-size"
        value[10]: Colon[183,184] value=":"
        value[11]: Whitespace[184,185] value=" "
        value[12]: Dimension[185,189] name="px" value=12 integer name[187,189] value[185,187]
        value[13]: Semicolon[189,190] value=";"
        value[14]: Whitespace[190,193] value="\n  "
        value[15]: Whitespace[208,211] value="\n  "
```

## prints {"mode":"beautify"}: code

```
/* comment 1 */
:root {
  /* comment 2 */
  --prop: {
    /* comment 3 */
    color/* comment 4 */: /* comment 5 */ #fff /* comment 6 */; /* comment 7 */
    /* comment 8 */
    font-size: 12px;
    /* comment 9 */
  };
  /* comment 10 */
}
/* comment 11 */

```

## prints {"mode":"minify"}: code

```
:root{--prop:{color: #fff; font-size: 12px;}}
```

## prints {"mode":"copy"}: code

```
   /* comment 1 */
       :root {
  /* comment 2 */
  --prop : {
  /* comment 3 */
color/* comment 4 */: /* comment 5 */#fff/* comment 6 */;/* comment 7 */
  /* comment 8 */
font-size: 12px;
  /* comment 9 */
  };
  /* comment 10 */
}
     /* comment 11 */

```
