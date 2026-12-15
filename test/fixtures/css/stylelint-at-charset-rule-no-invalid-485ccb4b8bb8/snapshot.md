## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] at-keyword[18,26|19,26] whitespace[26,27] string[27,34|28,33] semicolon[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: AtRule[18,34] name="charset" name[19,26]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: String[27,34] value="utf-8" value[28,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
@charset "utf-8";

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a { color: red; }
@charset "utf-8";
```
