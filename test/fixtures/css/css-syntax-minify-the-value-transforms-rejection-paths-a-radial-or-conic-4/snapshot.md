## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,39|13,38] dimension[39,43|39,41|41,43]integer whitespace[43,44] dimension[44,48|44,46|46,48]integer whitespace[48,49] ident[49,51] whitespace[51,52] ident[52,58] whitespace[58,59] ident[59,65] comma[65,66] ident[66,69] comma[69,70] ident[70,74] whitespace[74,75] dimension[75,78|75,76|76,78]integer right-parenthesis[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: QualifiedRule[0,80] block[1,80]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,79] name="background" name[2,12] value[13,79]
      value: Function[13,79] name="repeating-radial-gradient" name[13,38]
        value[0]: Dimension[39,43] name="px" value=10 integer name[41,43] value[39,41]
        value[1]: Whitespace[43,44] value=" "
        value[2]: Dimension[44,48] name="px" value=20 integer name[46,48] value[44,46]
        value[3]: Whitespace[48,49] value=" "
        value[4]: Ident[49,51] value="AT"
        value[5]: Whitespace[51,52] value=" "
        value[6]: Ident[52,58] value="Center"
        value[7]: Whitespace[58,59] value=" "
        value[8]: Ident[59,65] value="Center"
        value[9]: Comma[65,66] value=","
        value[10]: Ident[66,69] value="red"
        value[11]: Comma[69,70] value=","
        value[12]: Ident[70,74] value="blue"
        value[13]: Whitespace[74,75] value=" "
        value[14]: Dimension[75,78] name="px" value=5 integer name[76,78] value[75,76]
```

## prints {"mode":"beautify"}: code

```
a {
  background: repeating-radial-gradient(
    10px 20px at center center,
    red,
    blue 5px
  );
}

```

## prints {"mode":"minify"}: code

```
a{background:repeating-radial-gradient(10px 20px,red,blue 5px)}
```

## prints {"mode":"copy"}: code

```
a{background:repeating-radial-gradient(10px 20px AT Center Center,red,blue 5px)}
```
