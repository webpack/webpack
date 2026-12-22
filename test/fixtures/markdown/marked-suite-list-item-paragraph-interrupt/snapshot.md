## tokenizes: tokens

```
enter:list-unordered[0,72] enter:list-item[0,72] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,38] enter:data[2,38] exit:data[2,38] exit:chunk-text[2,38] enter:list-ordered[41,72] enter:list-item[41,72] enter:list-item-prefix[41,44] enter:list-item-value[41,43] exit:list-item-value[41,43] enter:list-item-marker[43,44] exit:list-item-marker[43,44] exit:list-item-prefix[41,44] enter:chunk-text[46,71] enter:data[46,71] exit:data[46,71] exit:chunk-text[46,71] exit:list-item[41,72] exit:list-ordered[41,72] exit:list-item[0,72] exit:list-unordered[0,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:paragraph[73,78] enter:chunk-text[73,77] enter:data[73,77] exit:data[73,77] exit:chunk-text[73,77] exit:paragraph[73,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:list-unordered[79,89] enter:list-item[79,89] enter:list-item-prefix[79,80] enter:list-item-marker[79,80] exit:list-item-marker[79,80] exit:list-item-prefix[79,80] enter:chunk-text[81,84] enter:data[81,84] exit:data[81,84] exit:chunk-text[81,84] enter:list-unordered[87,89] enter:list-item[87,89] enter:list-item-prefix[87,88] enter:list-item-marker[87,88] exit:list-item-marker[87,88] exit:list-item-prefix[87,88] exit:list-item[87,89] exit:list-unordered[87,89] exit:list-item[79,89] exit:list-unordered[79,89] enter:line-ending-blank[89,90] exit:line-ending-blank[89,90] enter:paragraph[90,95] enter:chunk-text[90,94] enter:data[90,94] exit:data[90,94] exit:chunk-text[90,94] exit:paragraph[90,95] enter:line-ending-blank[95,96] exit:line-ending-blank[95,96] enter:list-unordered[96,111] enter:list-item[96,111] enter:list-item-prefix[96,97] enter:list-item-marker[96,97] exit:list-item-marker[96,97] exit:list-item-prefix[96,97] enter:chunk-text[98,101] enter:data[98,101] exit:data[98,101] exit:chunk-text[98,101] enter:list-ordered[104,111] enter:list-item[104,111] enter:list-item-prefix[104,106] enter:list-item-value[104,105] exit:list-item-value[104,105] enter:list-item-marker[105,106] exit:list-item-marker[105,106] exit:list-item-prefix[104,106] enter:chunk-text[107,110] enter:data[107,110] exit:data[107,110] exit:chunk-text[107,110] exit:list-item[104,111] exit:list-ordered[104,111] exit:list-item[96,111] exit:list-unordered[96,111] enter:line-ending-blank[111,112] exit:line-ending-blank[111,112] enter:paragraph[112,117] enter:chunk-text[112,116] enter:data[112,116] exit:data[112,116] exit:chunk-text[112,116] exit:paragraph[112,117] enter:line-ending-blank[117,118] exit:line-ending-blank[117,118] enter:list-unordered[118,124] enter:list-item[118,124] enter:list-item-prefix[118,119] enter:list-item-marker[118,119] exit:list-item-marker[118,119] exit:list-item-prefix[118,119] enter:chunk-text[120,123] enter:data[120,123] exit:data[120,123] exit:chunk-text[120,123] exit:list-item[118,124] exit:list-unordered[118,124] enter:line-ending-blank[124,125] exit:line-ending-blank[124,125] enter:list-ordered[125,134] enter:list-item[125,134] enter:list-item-prefix[125,128] enter:list-item-value[125,127] exit:list-item-value[125,127] enter:list-item-marker[127,128] exit:list-item-marker[127,128] exit:list-item-prefix[125,128] enter:chunk-text[129,133] enter:data[129,133] exit:data[129,133] exit:chunk-text[129,133] exit:list-item[125,134] exit:list-ordered[125,134] end=134
```

## parses: tree

```
Root[0,134]
  children[0]: List[0,72]
    children: ListItem[0,72]
      children: Paragraph[2,72]
        children[0]: Text[2,38] value="The number of windows in my house is"
        children[1]: Text[38,39] value="\n"
        children[2]: Text[41,71] value="14.  The number of doors is 6."
  children[1]: Paragraph[73,78]
    children: Text[73,77] value="text"
  children[2]: List[79,89]
    children: ListItem[79,89]
      children: Paragraph[81,89]
        children[0]: Text[81,84] value="foo"
        children[1]: Text[84,85] value="\n"
        children[2]: Text[87,88] value="*"
  children[3]: Paragraph[90,95]
    children: Text[90,94] value="text"
  children[4]: List[96,111]
    children: ListItem[96,111]
      children[0]: Paragraph[98,102]
        children: Text[98,101] value="bar"
      children[1]: List[104,111] value=1 ordered
        children: ListItem[104,111]
          children: Paragraph[107,111]
            children: Text[107,110] value="baz"
  children[5]: Paragraph[112,117]
    children: Text[112,116] value="text"
  children[6]: List[118,124]
    children: ListItem[118,124]
      children: Paragraph[120,124]
        children: Text[120,123] value="qux"
  children[7]: List[125,134] value=14 ordered
    children: ListItem[125,134]
      children: Paragraph[129,134]
        children: Text[129,133] value="quux"
```

## prints {"mode":"beautify"}: code

```
- The number of windows in my house is
  14.  The number of doors is 6.

text

- foo
  *

text

- bar
  1. baz

text

- qux

14. quux
```

## prints {"mode":"copy"}: code

```
- The number of windows in my house is
  14.  The number of doors is 6.

text

- foo
  *

text

- bar
  1. baz

text

- qux

14. quux

```
