## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,32|18,31] comma[32,33] whitespace[33,34] string[34,41|35,40] comma[41,42] whitespace[42,43] ident[43,53] comma[53,54] whitespace[54,55] ident[55,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,65] name="font-family" name[4,15] value[17,65]
      value[0]: String[17,32] value="Lucida Grande" value[18,31]
      value[1]: Comma[32,33] value=","
      value[2]: Whitespace[33,34] value=" "
      value[3]: String[34,41] value="Arial" value[35,40]
      value[4]: Comma[41,42] value=","
      value[5]: Whitespace[42,43] value=" "
      value[6]: Ident[43,53] value="sans-serif"
      value[7]: Comma[53,54] value=","
      value[8]: Whitespace[54,55] value=" "
      value[9]: Ident[55,65] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Lucida Grande", "Arial", sans-serif, sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Lucida Grande,Arial,sans-serif,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Lucida Grande", 'Arial', sans-serif, sans-serif; }
```
