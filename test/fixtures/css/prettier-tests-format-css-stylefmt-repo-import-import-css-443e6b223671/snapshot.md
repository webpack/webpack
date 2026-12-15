## tokenizes: tokens

```
whitespace[0,8] at-keyword[8,15|9,15] whitespace[15,24] string[24,36|25,35] whitespace[36,40] semicolon[40,41] whitespace[41,44] at-keyword[44,51|45,51] whitespace[51,57] string[57,71|58,70] whitespace[71,72] semicolon[72,73] at-keyword[73,80|74,80] whitespace[80,81] string[81,91|82,90] semicolon[91,92] whitespace[92,93] delim[93,94] ident[94,99] left-curly-bracket[99,100] ident[100,105] colon[105,106] whitespace[106,107] ident[107,111] semicolon[111,112] whitespace[112,113] right-curly-bracket[113,114] whitespace[114,115] end=115
```

## parses: tree

```
Stylesheet[0,115]
  rules[0]: AtRule[8,40] name="import" name[9,15]
    prelude[0]: Whitespace[15,24] value="         "
    prelude[1]: String[24,36] value="./settings" value[25,35]
    prelude[2]: Whitespace[36,40] value="    "
  rules[1]: AtRule[44,72] name="import" name[45,51]
    prelude[0]: Whitespace[51,57] value="      "
    prelude[1]: String[57,71] value="./components" value[58,70]
    prelude[2]: Whitespace[71,72] value=" "
  rules[2]: AtRule[73,91] name="import" name[74,80]
    prelude[0]: Whitespace[80,81] value=" "
    prelude[1]: String[81,91] value="./themes" value[82,90]
  rules[3]: QualifiedRule[93,114] block[99,114]
    prelude[0]: Delim[93,94] value="."
    prelude[1]: Ident[94,99] value="class"
    declarations: Declaration[100,111] name="float" name[100,105] value[107,111]
      value: Ident[107,111] value="left"
```

## prints {"mode":"beautify"}: code

```
@import "./settings";

@import "./components";
@import "./themes";
.class {
  float: left;
}

```

## prints {"mode":"minify"}: code

```
@import "./settings";@import "./components";@import "./themes";.class{float:left}
```

## prints {"mode":"copy"}: code

```
        @import         "./settings"    ;


@import      "./components" ;@import "./themes";
.class{float: left;
}

```
