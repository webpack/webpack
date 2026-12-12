## tokenizes: tokens

```
comment[0,62|2,62|0,2]// comment[63,131|65,131|63,65]// comment[132,187|134,187|132,134]// string[188,192|189,191]="'" ;[192,193] string[194,198|195,197]="\"" ;[198,199] string[200,204|201,203]="'" ;[204,205] string[206,210|207,209]="\"" ;[210,211] string[212,216|213,215]="\\" ;[216,217] string[218,222|219,221]="a" ;[222,223] string[224,231|225,230]="hola" string[232,239|233,238]="hola" string[240,271|241,270]="hol\\a (the a is not escaped)" string[272,303|273,302]="hol\\a (the a is not escaped)" string[304,340|305,339]="multiple a unnecessary a escapes" string[341,377|342,376]="multiple a unnecessary a escapes" string[378,446|379,445]="unnecessarily escaped character preceded by escaped backslash \\a" string[447,515|448,514]="unnecessarily escaped character preceded by escaped backslash \\a" string[516,585|517,584]="unescaped character preceded by two escaped backslashes       \\\\a" string[586,655|587,654]="unescaped character preceded by two escaped backslashes       \\\\a" string[656,662|657,661]="aa" comment[663,710|665,710|663,665]// string[711,717|712,716]="aa" comment[718,765|720,765|718,720]// string[766,813|767,812]="escaped ‰ ‰ (should still stay escaped)" comment[815,836|817,836|815,817]// comment[837,924|839,924|837,839]// comment[925,967|927,967|925,927]// comment[968,1010|970,1010|968,970]// string[1011,1087|1012,1086]="meaningfully escaped alphabetical characters \n \r \u000b \t \b \f ✓ a" string[1088,1164|1089,1163]="meaningfully escaped alphabetical characters \n \r \u000b \t \b \f ✓ a" string[1165,1185|1166,1184]="escaped newline " string[1186,1214|1187,1213]="escaped carriage return " string[1215,1234|1216,1233]="escaped   " string[1235,1254|1236,1253]="escaped   " end=1255
```

## parses: tree

```
Program[0,1255] sourceType="module"
  body[0]: ExpressionStatement[188,193] directive="\\'"
    expression: Literal[188,192] value="'" raw="'\\''"
  body[1]: ExpressionStatement[194,199] directive="\\\""
    expression: Literal[194,198] value="\"" raw="'\\\"'"
  body[2]: ExpressionStatement[200,205] directive="\\'"
    expression: Literal[200,204] value="'" raw="\"\\'\""
  body[3]: ExpressionStatement[206,211] directive="\\\""
    expression: Literal[206,210] value="\"" raw="\"\\\"\""
  body[4]: ExpressionStatement[212,217] directive="\\\\"
    expression: Literal[212,216] value="\\" raw="'\\\\'"
  body[5]: ExpressionStatement[218,223] directive="\\a"
    expression: Literal[218,222] value="a" raw="'\\a'"
  body[6]: ExpressionStatement[224,231] directive="hol\\a"
    expression: Literal[224,231] value="hola" raw="\"hol\\a\""
  body[7]: ExpressionStatement[232,239] directive="hol\\a"
    expression: Literal[232,239] value="hola" raw="'hol\\a'"
  body[8]: ExpressionStatement[240,271] directive="hol\\\\a (the a is not escaped)"
    expression: Literal[240,271] value="hol\\a (the a is not escaped)" raw="\"hol\\\\a (the a is not escaped)\""
  body[9]: ExpressionStatement[272,303] directive="hol\\\\a (the a is not escaped)"
    expression: Literal[272,303] value="hol\\a (the a is not escaped)" raw="'hol\\\\a (the a is not escaped)'"
  body[10]: ExpressionStatement[304,340] directive="multiple \\a unnecessary \\a escapes"
    expression: Literal[304,340] value="multiple a unnecessary a escapes" raw="\"multiple \\a unnecessary \\a escapes\""
  body[11]: ExpressionStatement[341,377] directive="multiple \\a unnecessary \\a escapes"
    expression: Literal[341,377] value="multiple a unnecessary a escapes" raw="'multiple \\a unnecessary \\a escapes'"
  body[12]: ExpressionStatement[378,446] directive="unnecessarily escaped character preceded by escaped backslash \\\\\\a"
    expression: Literal[378,446] value="unnecessarily escaped character preceded by escaped backslash \\a" raw="\"unnecessarily escaped character preceded by escaped backslash \\\\\\a\""
  body[13]: ExpressionStatement[447,515] directive="unnecessarily escaped character preceded by escaped backslash \\\\\\a"
    expression: Literal[447,515] value="unnecessarily escaped character preceded by escaped backslash \\a" raw="'unnecessarily escaped character preceded by escaped backslash \\\\\\a'"
  body[14]: ExpressionStatement[516,585] directive="unescaped character preceded by two escaped backslashes       \\\\\\\\a"
    expression: Literal[516,585] value="unescaped character preceded by two escaped backslashes       \\\\a" raw="\"unescaped character preceded by two escaped backslashes       \\\\\\\\a\""
  body[15]: ExpressionStatement[586,655] directive="unescaped character preceded by two escaped backslashes       \\\\\\\\a"
    expression: Literal[586,655] value="unescaped character preceded by two escaped backslashes       \\\\a" raw="'unescaped character preceded by two escaped backslashes       \\\\\\\\a'"
  body[16]: ExpressionStatement[656,662] directive="\\a\\a"
    expression: Literal[656,662] value="aa" raw="\"\\a\\a\""
  body[17]: ExpressionStatement[711,717] directive="\\a\\a"
    expression: Literal[711,717] value="aa" raw="'\\a\\a'"
  body[18]: ExpressionStatement[766,813] directive="escaped \\u2030 \\‰ (should still stay escaped)"
    expression: Literal[766,813] value="escaped ‰ ‰ (should still stay escaped)" raw="'escaped \\u2030 \\‰ (should still stay escaped)'"
  body[19]: ExpressionStatement[1011,1087] directive="meaningfully escaped alphabetical characters \\n \\r \\v \\t \\b \\f \\u2713 \\x61"
    expression: Literal[1011,1087] value="meaningfully escaped alphabetical characters \n \r \u000b \t \b \f ✓ a" raw="\"meaningfully escaped alphabetical characters \\n \\r \\v \\t \\b \\f \\u2713 \\x61\""
  body[20]: ExpressionStatement[1088,1164] directive="meaningfully escaped alphabetical characters \\n \\r \\v \\t \\b \\f \\u2713 \\x61"
    expression: Literal[1088,1164] value="meaningfully escaped alphabetical characters \n \r \u000b \t \b \f ✓ a" raw="'meaningfully escaped alphabetical characters \\n \\r \\v \\t \\b \\f \\u2713 \\x61'"
  body[21]: ExpressionStatement[1165,1185] directive="escaped newline \\\n"
    expression: Literal[1165,1185] value="escaped newline " raw="'escaped newline \\\n'"
  body[22]: ExpressionStatement[1186,1214] directive="escaped carriage return \\\n"
    expression: Literal[1186,1214] value="escaped carriage return " raw="'escaped carriage return \\\n'"
  body[23]: ExpressionStatement[1215,1234] directive="escaped \\u2028 \\ "
    expression: Literal[1215,1234] value="escaped   " raw="'escaped \\u2028 \\ '"
  body[24]: ExpressionStatement[1235,1254] directive="escaped \\u2029 \\ "
    expression: Literal[1235,1254] value="escaped   " raw="'escaped \\u2029 \\ '"
```

## prints {"mode":"beautify"}: code

```
'\'';
'\"';
"\'";
"\"";
'\\';
'\a';
"hol\a";
'hol\a';
"hol\\a (the a is not escaped)";
'hol\\a (the a is not escaped)';
"multiple \a unnecessary \a escapes";
'multiple \a unnecessary \a escapes';
"unnecessarily escaped character preceded by escaped backslash \\\a";
'unnecessarily escaped character preceded by escaped backslash \\\a';
"unescaped character preceded by two escaped backslashes       \\\\a";
'unescaped character preceded by two escaped backslashes       \\\\a';
"\a\a";
'\a\a';
'escaped \u2030 \‰ (should still stay escaped)';
"meaningfully escaped alphabetical characters \n \r \v \t \b \f \u2713 \x61";
'meaningfully escaped alphabetical characters \n \r \v \t \b \f \u2713 \x61';
'escaped newline \
';
'escaped carriage return \
';
'escaped \u2028 \ ';
'escaped \u2029 \ ';
```

## prints {"mode":"minify"}: code

```
'\'';'\"';"\'";"\"";'\\';'\a';"hol\a";'hol\a';"hol\\a (the a is not escaped)";'hol\\a (the a is not escaped)';"multiple \a unnecessary \a escapes";'multiple \a unnecessary \a escapes';"unnecessarily escaped character preceded by escaped backslash \\\a";'unnecessarily escaped character preceded by escaped backslash \\\a';"unescaped character preceded by two escaped backslashes       \\\\a";'unescaped character preceded by two escaped backslashes       \\\\a';"\a\a";'\a\a';'escaped \u2030 \‰ (should still stay escaped)';"meaningfully escaped alphabetical characters \n \r \v \t \b \f \u2713 \x61";'meaningfully escaped alphabetical characters \n \r \v \t \b \f \u2713 \x61';'escaped newline \
';'escaped carriage return \
';'escaped \u2028 \ ';'escaped \u2029 \ ';
```

## prints {"mode":"copy"}: code

```
// Unnecessary escapes. (adapted from tests/quotes/strings.js)
// Note that in directives, unnecessary escapes should be preserved.
// See https://github.com/prettier/prettier/issues/1555
'\'';
'\"';
"\'";
"\"";
'\\';
'\a';
"hol\a"
'hol\a'
"hol\\a (the a is not escaped)"
'hol\\a (the a is not escaped)'
"multiple \a unnecessary \a escapes"
'multiple \a unnecessary \a escapes'
"unnecessarily escaped character preceded by escaped backslash \\\a"
'unnecessarily escaped character preceded by escaped backslash \\\a'
"unescaped character preceded by two escaped backslashes       \\\\a"
'unescaped character preceded by two escaped backslashes       \\\\a'
"\a\a" // consecutive unnecessarily escaped characters
'\a\a' // consecutive unnecessarily escaped characters
'escaped \u2030 \‰ (should still stay escaped)'

// Meaningful escapes
// Commented out to avoid `SyntaxError: Octal literals are not allowed in strict mode.`
// "octal escapes \0 \1 \2 \3 \4 \5 \6 \7"
// 'octal escapes \0 \1 \2 \3 \4 \5 \6 \7'
"meaningfully escaped alphabetical characters \n \r \v \t \b \f \u2713 \x61"
'meaningfully escaped alphabetical characters \n \r \v \t \b \f \u2713 \x61'
'escaped newline \
'
'escaped carriage return \
'
'escaped \u2028 \ '
'escaped \u2029 \ '

```
