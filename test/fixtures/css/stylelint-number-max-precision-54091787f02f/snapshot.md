## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,30|20,29] whitespace[30,31] function[31,35|31,34] string[35,40|36,39] whitespace[40,41] number[41,46]number delim[46,47] ident[47,50] right-parenthesis[50,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="background" name[4,14] value[16,51]
      value[0]: Url[16,30] value="1.123.jpg" value[20,29]
      value[1]: Whitespace[30,31] value=" "
      value[2]: Function[31,51] name="url" name[31,34]
        value[0]: String[35,40] value="foo" value[36,39]
        value[1]: Whitespace[40,41] value=" "
        value[2]: Number[41,46] value=1.123 value[41,46]
        value[3]: Delim[46,47] value="."
        value[4]: Ident[47,50] value="jpg"
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(1.123.jpg) url("foo" 1.123.jpg);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(1.123.jpg)url("foo" 1.123.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url(1.123.jpg) url("foo" 1.123.jpg); }
```
