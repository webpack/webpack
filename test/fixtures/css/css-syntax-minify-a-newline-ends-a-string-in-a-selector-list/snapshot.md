## tokenizes: tokens

```
delim[0,1] ident[1,2] warning[4,5]:newline-in-string bad-string[2,4|3,4] whitespace[4,5] comma[5,6] string[6,35|7,34] comma[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,42] colon[42,43] number[43,44]integer right-curly-bracket[44,45] delim[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,45] block[38,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="z"
    prelude[2]: BadString[2,4] value="\"x" value[3,4]
    prelude[3]: Whitespace[4,5] value="\n"
    prelude[4]: Comma[5,6] value=","
    prelude[5]: String[6,35] value="a,.a{}body{display:none}.c{" value[7,34]
    prelude[6]: Comma[35,36] value=","
    prelude[7]: Delim[36,37] value="."
    prelude[8]: Ident[37,38] value="b"
    declarations: Declaration[39,44] name="top" name[39,42] value[43,44]
      value: Number[43,44] value=0 integer value[43,44]
  rules[1]: QualifiedRule[45,54] block[47,54]
    prelude[0]: Delim[45,46] value="."
    prelude[1]: Ident[46,47] value="q"
    declarations: Declaration[48,53] name="top" name[48,51] value[52,53]
      value: Number[52,53] value=3 integer value[52,53]
```

## parses: errors

```
warning[4,5]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
.z"x
 , "a,.a{}body{display:none}.c{", .b {
  top: 0;
}
.q {
  top: 3;
}

```

## prints {"mode":"minify"}: code

```
"a,.a{}body{display:none}.c{",.b,.z"x
{top:0}.q{top:3}
```

## prints {"mode":"copy"}: code

```
.z"x
,"a,.a{}body{display:none}.c{",.b{top:0}.q{top:3}
```
