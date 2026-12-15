## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,26|12,25] dimension[26,31|26,28|28,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,38|34,36|36,38]integer right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="margin" name[4,10] value[12,39]
      value: Function[12,39] name="some-function" name[12,25]
        value[0]: Dimension[26,31] name="pix" value=13 integer name[28,31] value[26,28]
        value[1]: Whitespace[31,32] value=" "
        value[2]: Delim[32,33] value="+"
        value[3]: Whitespace[33,34] value=" "
        value[4]: Dimension[34,38] name="px" value=10 integer name[36,38] value[34,36]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: some-function(13pix + 10px);
}

```

## prints {"mode":"minify"}: code

```
a{margin:some-function(13pix + 10px)}
```

## prints {"mode":"copy"}: code

```
a { margin: some-function(13pix + 10px); }
```
