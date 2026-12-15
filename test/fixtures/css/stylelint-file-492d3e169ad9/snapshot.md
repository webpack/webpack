## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,21|13,20] right-parenthesis[21,22] semicolon[22,23] whitespace[23,24] at-keyword[24,31|25,31] whitespace[31,32] function[32,36|32,35] string[36,45|37,44] right-parenthesis[45,46] semicolon[46,47] whitespace[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: AtRule[0,22] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,22] name="url" name[8,11]
      value: String[12,21] value="./a.css" value[13,20]
  rules[1]: AtRule[24,46] name="import" name[25,31]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: Function[32,46] name="url" name[32,35]
      value: String[36,45] value="./b.css" value[37,44]
```

## prints {"mode":"beautify"}: code

```
@import url("./a.css");
@import url("./b.css");
```

## prints {"mode":"minify"}: code

```
@import url(./a.css);@import url(./b.css);
```

## prints {"mode":"copy"}: code

```
@import url("./a.css");
@import url("./b.css");

```
