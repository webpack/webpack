## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] delim[7,8] ident[8,13] hash[13,16|14,16]# comma[16,17] whitespace[17,18] delim[18,19] ident[19,24] colon[24,25] function[25,29|25,28] delim[29,30] colon[30,31] ident[31,36] right-parenthesis[36,37] right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] ident[41,46] colon[46,47] whitespace[47,48] ident[48,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] whitespace[54,56] colon[56,57] function[57,64|57,63] ident[64,73] whitespace[73,74] ident[74,78] whitespace[78,79] string[79,91|80,90] right-parenthesis[91,92] whitespace[92,93] left-curly-bracket[93,94] right-curly-bracket[94,95] whitespace[95,96] end=96
```

## parses: tree

```
Stylesheet[0,96]
  rules[0]: QualifiedRule[0,54] block[39,54]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,38] name="local" name[1,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,13] value="class"
      value[2]: Hash[13,16] value="id" id name[14,16]
      value[3]: Comma[16,17] value=","
      value[4]: Whitespace[17,18] value=" "
      value[5]: Delim[18,19] value="."
      value[6]: Ident[19,24] value="class"
      value[7]: Colon[24,25] value=":"
      value[8]: Function[25,37] name="not" name[25,28]
        value[0]: Delim[29,30] value="*"
        value[1]: Colon[30,31] value=":"
        value[2]: Ident[31,36] value="hover"
    prelude[2]: Whitespace[38,39] value=" "
    declarations: Declaration[41,51] name="color" name[41,46] value[48,51]
      value: Ident[48,51] value="red"
  rules[1]: QualifiedRule[56,95] block[93,95]
    prelude[0]: Colon[56,57] value=":"
    prelude[1]: Function[57,92] name="import" name[57,63]
      value[0]: Ident[64,73] value="something"
      value[1]: Whitespace[73,74] value=" "
      value[2]: Ident[74,78] value="from"
      value[3]: Whitespace[78,79] value=" "
      value[4]: String[79,91] value=":somewhere" value[80,90]
    prelude[2]: Whitespace[92,93] value=" "
```

## prints {"mode":"beautify"}: code

```
:local(.class#id, .class:not(*:hover)) {
  color: red;
}

:import(something from ":somewhere") {
}

```

## prints {"mode":"minify"}: code

```
:local(.class#id,.class:not(:hover)){color:red}
```

## prints {"mode":"copy"}: code

```
:local(.class#id, .class:not(*:hover)) { color: red; }

:import(something from ":somewhere") {}

```
