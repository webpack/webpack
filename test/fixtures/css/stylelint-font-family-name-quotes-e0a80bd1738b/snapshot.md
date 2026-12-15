## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,32|18,31] comma[32,33] whitespace[33,34] string[34,41|35,40] comma[41,42] whitespace[42,43] string[43,55|44,54] semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,55] name="font-family" name[4,15] value[17,55]
      value[0]: String[17,32] value="Lucida Grande" value[18,31]
      value[1]: Comma[32,33] value=","
      value[2]: Whitespace[33,34] value=" "
      value[3]: String[34,41] value="Arial" value[35,40]
      value[4]: Comma[41,42] value=","
      value[5]: Whitespace[42,43] value=" "
      value[6]: String[43,55] value="sans-serif" value[44,54]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Lucida Grande", "Arial", "sans-serif";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Lucida Grande,Arial,"sans-serif"}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Lucida Grande", "Arial", "sans-serif"; }
```
