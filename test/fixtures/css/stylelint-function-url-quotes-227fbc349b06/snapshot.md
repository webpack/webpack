## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,14|10,13] whitespace[14,15] string[15,35|16,34] whitespace[35,36] right-parenthesis[36,37] semicolon[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,37] name="document" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,37] name="url" name[10,13]
      value[0]: Whitespace[14,15] value=" "
      value[1]: String[15,35] value="http://www.w3.org/" value[16,34]
      value[2]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
@document url("http://www.w3.org/");

```

## prints {"mode":"minify"}: code

```
@document url(http://www.w3.org/);
```

## prints {"mode":"copy"}: code

```
@document url( "http://www.w3.org/" );
```
