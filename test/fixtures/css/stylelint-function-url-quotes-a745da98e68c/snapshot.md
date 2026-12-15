## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,14|10,13] string[14,34|15,33] right-parenthesis[34,35] semicolon[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,35] name="document" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,35] name="url" name[10,13]
      value: String[14,34] value="http://www.w3.org/" value[15,33]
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
@document url('http://www.w3.org/');
```
