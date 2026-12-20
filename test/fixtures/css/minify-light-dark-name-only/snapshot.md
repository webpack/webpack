## tokenizes: tokens

```
comment[0,131|2,129|0,2]/* whitespace[131,132] delim[132,133] ident[133,150] whitespace[150,151] left-curly-bracket[151,152] whitespace[152,153] ident[153,165] colon[165,166] whitespace[166,167] ident[167,172] whitespace[172,173] ident[173,177] whitespace[177,178] right-curly-bracket[178,179] whitespace[179,180] comment[180,258|182,256|180,182]/* whitespace[258,259] delim[259,260] ident[260,261] whitespace[261,262] left-curly-bracket[262,263] whitespace[263,264] ident[264,269] colon[269,270] whitespace[270,271] function[271,285|271,284] dimension[285,288|285,286|286,288]integer right-parenthesis[288,289] whitespace[289,290] right-curly-bracket[290,291] whitespace[291,292] delim[292,293] ident[293,294] whitespace[294,295] left-curly-bracket[295,296] whitespace[296,297] ident[297,302] colon[302,303] whitespace[303,304] ident[304,307] whitespace[307,308] right-curly-bracket[308,309] whitespace[309,310] end=310
```

## parses: tree

```
Stylesheet[131,310]
  rules[0]: QualifiedRule[132,179] block[151,179]
    prelude[0]: Delim[132,133] value="."
    prelude[1]: Ident[133,150] value="scheme-light-dark"
    prelude[2]: Whitespace[150,151] value=" "
    declarations: Declaration[153,178] name="color-scheme" name[153,165] value[167,177]
      value[0]: Ident[167,172] value="light"
      value[1]: Whitespace[172,173] value=" "
      value[2]: Ident[173,177] value="dark"
  rules[1]: QualifiedRule[259,291] block[262,291]
    prelude[0]: Delim[259,260] value="."
    prelude[1]: Ident[260,261] value="b"
    prelude[2]: Whitespace[261,262] value=" "
    declarations: Declaration[264,290] name="width" name[264,269] value[271,289]
      value: Function[271,289] name="my-light-dark" name[271,284]
        value: Dimension[285,288] name="px" value=1 integer name[286,288] value[285,286]
  rules[2]: QualifiedRule[292,309] block[295,309]
    prelude[0]: Delim[292,293] value="."
    prelude[1]: Ident[293,294] value="a"
    prelude[2]: Whitespace[294,295] value=" "
    declarations: Declaration[297,308] name="color" name[297,302] value[304,307]
      value: Ident[304,307] value="red"
```

## prints {"mode":"beautify"}: code

```
/* The class name holds the same text the function does, and a name is not a
   call, so the lowering has nothing to write here. */
.scheme-light-dark {
  color-scheme: light dark;
}
/* A function whose name ends in the same text is not that function either. */
.b {
  width: my-light-dark(1px);
}
.a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.scheme-light-dark{color-scheme:light dark}.b{width:my-light-dark(1px)}.a{color:red}
```

## prints {"mode":"copy"}: code

```
/* The class name holds the same text the function does, and a name is not a
   call, so the lowering has nothing to write here. */
.scheme-light-dark { color-scheme: light dark }
/* A function whose name ends in the same text is not that function either. */
.b { width: my-light-dark(1px) }
.a { color: red }

```
