## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,25] colon[25,26] function[26,36|26,35] function[36,41|36,40] percentage[41,43|41,42]integer whitespace[43,44] delim[44,45] whitespace[45,46] dimension[46,49|46,47|47,49]integer right-parenthesis[49,50] comma[50,51] function[51,56|51,55] percentage[56,58|56,57]integer whitespace[58,59] delim[59,60] whitespace[60,61] dimension[61,64|61,62|62,64]integer right-parenthesis[64,65] right-parenthesis[65,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: AtRule[0,68] name="keyframes" name[1,10] block[12,68]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,67] block[15,67]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,66] name="transform" name[16,25] value[26,66]
        value: Function[26,66] name="translate" name[26,35]
          value[0]: Function[36,50] name="calc" name[36,40]
            value[0]: Percentage[41,43] value=0 integer value[41,42]
            value[1]: Whitespace[43,44] value=" "
            value[2]: Delim[44,45] value="+"
            value[3]: Whitespace[45,46] value=" "
            value[4]: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
          value[1]: Comma[50,51] value=","
          value[2]: Function[51,65] name="calc" name[51,55]
            value[0]: Percentage[56,58] value=0 integer value[56,57]
            value[1]: Whitespace[58,59] value=" "
            value[2]: Delim[59,60] value="-"
            value[3]: Whitespace[60,61] value=" "
            value[4]: Dimension[61,64] name="vw" value=2 integer name[62,64] value[61,62]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    transform: translate(calc(0% + 1px), calc(0% - 2vw));
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{transform:translate(calc(0% + 1px),calc(0% - 2vw))}}
```
