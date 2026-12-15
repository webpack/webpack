## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,22] colon[22,23] whitespace[23,24] url[24,46|30,43] semicolon[46,47] whitespace[47,50] ident[50,57] colon[57,58] whitespace[58,59] url[59,98|66,94] semicolon[98,99] whitespace[99,102] ident[102,109] colon[109,110] whitespace[110,111] url[111,150|118,146] semicolon[150,151] whitespace[151,154] ident[154,159] colon[159,160] whitespace[160,161] url[161,183|167,180] semicolon[183,184] whitespace[184,185] right-curly-bracket[185,186] whitespace[186,187] end=187
```

## parses: tree

```
Stylesheet[0,187]
  rules: QualifiedRule[0,186] block[2,186]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,46] name="background-image" name[6,22] value[24,46]
      value: Url[24,46] value="foo bar " value[30,43]
    declarations[1]: Declaration[50,98] name="content" name[50,57] value[59,98]
      value: Url[59,98] value="https://example.com/  .jpg" value[66,94]
    declarations[2]: Declaration[102,150] name="content" name[102,109] value[111,150]
      value: Url[111,150] value="https://example.com/)).jpg" value[118,146]
    declarations[3]: Declaration[154,183] name="--raw" name[154,159] value[161,183]
      value: Url[161,183] value="untouched.png" value[167,180]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(\66 oo\ bar\ );
  content: url(https://example.com/\ \ .jpg);
  content: url(   https://example.com/\)\).jpg   );
  --raw: url(  untouched.png  );
}

```

## prints {"mode":"minify"}: code

```
a{content:url(https://example.com/\ \ .jpg);content:url(https://example.com/\)\).jpg);--raw:url(  untouched.png  );background-image:url(\66 oo\ bar\ )}
```

## prints {"mode":"copy"}: code

```
a {
  background-image: url(  \66 oo\ bar\   );
  content: url(   https://example.com/\ \ .jpg   );
  content: url(   https://example.com/\)\).jpg   );
  --raw: url(  untouched.png  );
}

```
