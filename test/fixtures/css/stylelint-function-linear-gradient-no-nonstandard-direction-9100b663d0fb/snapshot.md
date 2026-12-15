## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] dimension[35,40|35,37|37,40]integer comma[40,41] whitespace[41,42] hash[42,46|43,46]# comma[46,47] whitespace[47,48] hash[48,52|49,52] right-parenthesis[52,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[5,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,53] name="background" name[7,17] value[19,53]
      value: Function[19,53] name="linear-gradient" name[19,34]
        value[0]: Dimension[35,40] name="deg" value=45 integer name[37,40] value[35,37]
        value[1]: Comma[40,41] value=","
        value[2]: Whitespace[41,42] value=" "
        value[3]: Hash[42,46] value="fff" id name[43,46]
        value[4]: Comma[46,47] value=","
        value[5]: Whitespace[47,48] value=" "
        value[6]: Hash[48,52] value="000" name[49,52]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(45deg, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(45deg,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(45deg, #fff, #000); }
```
