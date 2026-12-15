## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] whitespace[9,10] ident[10,16] colon[16,17] whitespace[17,18] ident[18,34] delim[34,35] ident[35,44] delim[44,45] function[45,54|45,53] ident[54,67] delim[67,68] string[68,76|69,75] comma[76,77] whitespace[77,78] ident[78,89] delim[89,90] string[90,97|91,96] comma[97,98] whitespace[98,99] ident[99,111] delim[111,112] number[112,113]integer right-parenthesis[113,114] right-curly-bracket[114,115] end=115
```

## parses: tree

```
Stylesheet[0,115]
  rules: QualifiedRule[0,115] block[1,115]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,114] name="filter" name[2,8] value[10,114]
      value[0]: Ident[10,16] value="progid"
      value[1]: Colon[16,17] value=":"
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,34] value="DXImageTransform"
      value[4]: Delim[34,35] value="."
      value[5]: Ident[35,44] value="Microsoft"
      value[6]: Delim[44,45] value="."
      value[7]: Function[45,114] name="gradient" name[45,53]
        value[0]: Ident[54,67] value="startColorstr"
        value[1]: Delim[67,68] value="="
        value[2]: String[68,76] value="$start" value[69,75]
        value[3]: Comma[76,77] value=","
        value[4]: Whitespace[77,78] value=" "
        value[5]: Ident[78,89] value="endColorstr"
        value[6]: Delim[89,90] value="="
        value[7]: String[90,97] value="$stop" value[91,96]
        value[8]: Comma[97,98] value=","
        value[9]: Whitespace[98,99] value=" "
        value[10]: Ident[99,111] value="GradientType"
        value[11]: Delim[111,112] value="="
        value[12]: Number[112,113] value=0 integer value[112,113]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: progid: DXImageTransform.Microsoft.gradient(startColorstr='$start', endColorstr='$stop', GradientType=0);
}

```

## prints {"mode":"minify"}: code

```
a{filter:progid:DXImageTransform.Microsoft.gradient(startColorstr="$start",endColorstr="$stop",GradientType=0)}
```

## prints {"mode":"copy"}: code

```
a{filter: progid: DXImageTransform.Microsoft.gradient(startColorstr='$start', endColorstr='$stop', GradientType=0)}
```
