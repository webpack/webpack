## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] url[10,33|14,32] comma[33,34] whitespace[34,35] function[35,46|35,45] ident[46,50] colon[50,51] delim[51,52] delim[52,53] ident[53,56] delim[56,57] ident[57,59] delim[59,60] ident[60,63] delim[63,64] ident[64,69] delim[69,70] right-parenthesis[70,71] comma[71,72] whitespace[72,73] function[73,80|73,79] ident[80,87] delim[87,88] ident[88,91] right-parenthesis[91,92] comma[92,93] whitespace[93,94] function[94,101|94,100] string[101,111|102,110] right-parenthesis[111,112] end=112
```

## parses: tree

```
Stylesheet[0,112]
  rules: AtRule[0,112] name="document" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Url[10,33] value="http://www.w3.org/" value[14,32]
    prelude[2]: Comma[33,34] value=","
    prelude[3]: Whitespace[34,35] value=" "
    prelude[4]: Function[35,71] name="url-prefix" name[35,45]
      value[0]: Ident[46,50] value="http"
      value[1]: Colon[50,51] value=":"
      value[2]: Delim[51,52] value="/"
      value[3]: Delim[52,53] value="/"
      value[4]: Ident[53,56] value="www"
      value[5]: Delim[56,57] value="."
      value[6]: Ident[57,59] value="w3"
      value[7]: Delim[59,60] value="."
      value[8]: Ident[60,63] value="org"
      value[9]: Delim[63,64] value="/"
      value[10]: Ident[64,69] value="Style"
      value[11]: Delim[69,70] value="/"
    prelude[5]: Comma[71,72] value=","
    prelude[6]: Whitespace[72,73] value=" "
    prelude[7]: Function[73,92] name="domain" name[73,79]
      value[0]: Ident[80,87] value="mozilla"
      value[1]: Delim[87,88] value="."
      value[2]: Ident[88,91] value="org"
    prelude[8]: Comma[92,93] value=","
    prelude[9]: Whitespace[93,94] value=" "
    prelude[10]: Function[94,112] name="regexp" name[94,100]
      value: String[101,111] value="https:.*" value[102,110]
```

## prints {"mode":"beautify"}: code

```
@document url(http://www.w3.org/), url-prefix(http://www.w3.org/Style/),
  domain(mozilla.org), regexp("https:.*");

```

## prints {"mode":"minify"}: code

```
@document url(http://www.w3.org/),url-prefix(http://www.w3.org/Style/),domain(mozilla.org),regexp("https:.*");
```

## prints {"mode":"copy"}: code

```
@document url(http://www.w3.org/), url-prefix(http://www.w3.org/Style/), domain(mozilla.org), regexp('https:.*')
```
