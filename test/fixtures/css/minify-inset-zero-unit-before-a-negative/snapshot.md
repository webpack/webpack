## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] dimension[21,24|21,22|22,24]integer whitespace[24,25] dimension[25,29|25,27|27,29]integer right-parenthesis[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,46] colon[46,47] whitespace[47,48] function[48,54|48,53] dimension[54,57|54,55|55,57]integer whitespace[57,58] dimension[58,61|58,59|59,61]integer whitespace[61,62] dimension[62,65|62,63|63,65]integer whitespace[65,66] dimension[66,69|66,67|67,69]integer whitespace[69,70] ident[70,75] whitespace[75,76] dimension[76,79|76,77|77,79]integer right-parenthesis[79,80] whitespace[80,81] right-curly-bracket[81,82] whitespace[82,83] ident[83,84] whitespace[84,85] left-curly-bracket[85,86] whitespace[86,87] ident[87,96] colon[96,97] whitespace[97,98] function[98,103|98,102] dimension[103,106|103,104|104,106]integer whitespace[106,107] dimension[107,110|107,108|108,110]integer whitespace[110,111] dimension[111,114|111,112|112,114]integer whitespace[114,115] dimension[115,118|115,116|116,118]integer whitespace[118,119] ident[119,124] whitespace[124,125] dimension[125,128|125,126|126,128]integer right-parenthesis[128,129] whitespace[129,130] right-curly-bracket[130,131] whitespace[131,132] end=132
```

## parses: tree

```
Stylesheet[0,132]
  rules[0]: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="clip-path" name[4,13] value[15,30]
      value: Function[15,30] name="inset" name[15,20]
        value[0]: Dimension[21,24] name="mm" value=0 integer name[22,24] value[21,22]
        value[1]: Whitespace[24,25] value=" "
        value[2]: Dimension[25,29] name="mm" value=-1 integer name[27,29] value[25,27]
  rules[1]: QualifiedRule[33,82] block[35,82]
    prelude[0]: Ident[33,34] value="b"
    prelude[1]: Whitespace[34,35] value=" "
    declarations: Declaration[37,81] name="clip-path" name[37,46] value[48,80]
      value: Function[48,80] name="inset" name[48,53]
        value[0]: Dimension[54,57] name="px" value=0 integer name[55,57] value[54,55]
        value[1]: Whitespace[57,58] value=" "
        value[2]: Dimension[58,61] name="px" value=1 integer name[59,61] value[58,59]
        value[3]: Whitespace[61,62] value=" "
        value[4]: Dimension[62,65] name="px" value=0 integer name[63,65] value[62,63]
        value[5]: Whitespace[65,66] value=" "
        value[6]: Dimension[66,69] name="px" value=1 integer name[67,69] value[66,67]
        value[7]: Whitespace[69,70] value=" "
        value[8]: Ident[70,75] value="round"
        value[9]: Whitespace[75,76] value=" "
        value[10]: Dimension[76,79] name="px" value=2 integer name[77,79] value[76,77]
  rules[2]: QualifiedRule[83,131] block[85,131]
    prelude[0]: Ident[83,84] value="c"
    prelude[1]: Whitespace[84,85] value=" "
    declarations: Declaration[87,130] name="clip-path" name[87,96] value[98,129]
      value: Function[98,129] name="rect" name[98,102]
        value[0]: Dimension[103,106] name="px" value=0 integer name[104,106] value[103,104]
        value[1]: Whitespace[106,107] value=" "
        value[2]: Dimension[107,110] name="px" value=1 integer name[108,110] value[107,108]
        value[3]: Whitespace[110,111] value=" "
        value[4]: Dimension[111,114] name="px" value=2 integer name[112,114] value[111,112]
        value[5]: Whitespace[114,115] value=" "
        value[6]: Dimension[115,118] name="px" value=0 integer name[116,118] value[115,116]
        value[7]: Whitespace[118,119] value=" "
        value[8]: Ident[119,124] value="round"
        value[9]: Whitespace[124,125] value=" "
        value[10]: Dimension[125,128] name="px" value=0 integer name[126,128] value[125,126]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset(0mm -1mm);
}
b {
  clip-path: inset(0px 1px 0px 1px round 2px);
}
c {
  clip-path: rect(0px 1px 2px 0px round 0px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset(0-1mm)}b{clip-path:inset(0 1px round 2px)}c{clip-path:rect(0 1px 2px 0)}
```

## prints {"mode":"copy"}: code

```
a { clip-path: inset(0mm -1mm) }
b { clip-path: inset(0px 1px 0px 1px round 2px) }
c { clip-path: rect(0px 1px 2px 0px round 0px) }

```
