## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] at-keyword[18,26|19,26] whitespace[26,27] string[27,40|28,39] semicolon[40,41] whitespace[41,42] at-keyword[42,50|43,50] whitespace[50,51] string[51,64|52,63] semicolon[64,65] whitespace[65,66] comment[66,105|68,103|66,68]/* whitespace[105,106] at-keyword[106,114|107,114] whitespace[114,116] string[116,123|117,122] semicolon[123,124] whitespace[124,125] comment[125,159|127,157|125,127]/* whitespace[159,160] at-keyword[160,168|161,168] whitespace[168,169] string[169,176|170,175] semicolon[176,177] whitespace[177,178] comment[178,242|180,240|178,180]/* whitespace[242,243] at-keyword[243,251|244,251] whitespace[251,252] ident[252,257] semicolon[257,258] whitespace[258,259] comment[259,323|261,321|259,261]/* whitespace[323,324] end=324
```

## parses: tree

```
Stylesheet[0,324]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: AtRule[18,40] name="charset" name[19,26]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: String[27,40] value="iso-8859-15" value[28,39]
  rules[2]: AtRule[42,64] name="charset" name[43,50]
    prelude[0]: Whitespace[50,51] value=" "
    prelude[1]: String[51,64] value="iso-8859-15" value[52,63]
  rules[3]: AtRule[106,123] name="charset" name[107,114]
    prelude[0]: Whitespace[114,116] value="  "
    prelude[1]: String[116,123] value="UTF-8" value[117,122]
  rules[4]: AtRule[160,176] name="charset" name[161,168]
    prelude[0]: Whitespace[168,169] value=" "
    prelude[1]: String[169,176] value="UTF-8" value[170,175]
  rules[5]: AtRule[243,257] name="charset" name[244,251]
    prelude[0]: Whitespace[251,252] value=" "
    prelude[1]: Ident[252,257] value="UTF-8"
```

## prints {"mode":"beautify"}: code

```
@charset "UTF-8";
@charset "iso-8859-15";
@charset 'iso-8859-15'; /* Invalid, wrong quoting style used */
@charset "UTF-8"; /* Invalid, more than one space */
@charset "UTF-8"; /* Invalid, there is a character (a space) before the at-rule */
@charset UTF-8; /* Invalid, without ' or ", the charset is not a CSS <string> */

```

## prints {"mode":"copy"}: code

```
@charset "UTF-8";
@charset "iso-8859-15";
@charset 'iso-8859-15'; /* Invalid, wrong quoting style used */
@charset  "UTF-8"; /* Invalid, more than one space */
@charset "UTF-8"; /* Invalid, there is a character (a space) before the at-rule */
@charset UTF-8; /* Invalid, without ' or ", the charset is not a CSS <string> */

```
