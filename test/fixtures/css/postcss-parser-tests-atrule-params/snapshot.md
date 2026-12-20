## tokenizes: tokens

```
at-keyword[0,14|1,14] comment[14,24|16,22|14,16]/* whitespace[24,25] comment[25,37|27,35|25,27]/* whitespace[37,38] function[38,42|38,41] string[42,57|43,56] right-parenthesis[57,58] whitespace[58,59] comment[59,66|61,64|59,61]/* whitespace[66,67] left-curly-bracket[67,68] right-curly-bracket[68,69] whitespace[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: AtRule[0,69] name="-moz-document" name[1,14] block[67,69]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: Whitespace[37,38] value=" "
    prelude[2]: Function[38,58] name="url" name[38,41]
      value: String[42,57] value="example.com/{" value[43,56]
    prelude[3]: Whitespace[58,59] value=" "
    prelude[4]: Whitespace[66,67] value=" "
```

## prints {"mode":"beautify"}: code

```
@-moz-document /* near */ /* filter */ url("example.com/{") /* a */ {
}

```

## prints {"mode":"copy"}: code

```
@-moz-document/* near */ /* filter */ url("example.com/{") /* a */ {}

```
