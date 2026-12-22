## tokenizes: tokens

```
enter:list-unordered[0,13] enter:list-item[0,13] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[5,8] enter:data[5,8] exit:data[5,8] exit:chunk-text[5,8] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] exit:list-item[0,13] exit:list-unordered[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,24] enter:chunk-text[14,23] enter:data[14,23] exit:data[14,23] exit:chunk-text[14,23] exit:paragraph[14,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:list-ordered[25,41] enter:list-item[25,41] enter:list-item-prefix[25,27] enter:list-item-value[25,26] exit:list-item-value[25,26] enter:list-item-marker[26,27] exit:list-item-marker[26,27] exit:list-item-prefix[25,27] enter:chunk-text[31,34] enter:data[31,34] exit:data[31,34] exit:chunk-text[31,34] enter:chunk-text[37,40] enter:data[37,40] exit:data[37,40] exit:chunk-text[37,40] exit:list-item[25,41] exit:list-ordered[25,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:paragraph[42,52] enter:chunk-text[42,51] enter:data[42,51] exit:data[42,51] exit:chunk-text[42,51] exit:paragraph[42,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:list-unordered[53,67] enter:list-item[53,67] enter:list-item-prefix[53,54] enter:list-item-marker[53,54] exit:list-item-marker[53,54] exit:list-item-prefix[53,54] enter:chunk-text[58,66] enter:data[58,66] exit:data[58,66] exit:chunk-text[58,66] exit:list-item[53,67] exit:list-unordered[53,67] enter:paragraph[67,71] enter:chunk-text[67,70] enter:data[67,70] exit:data[67,70] exit:chunk-text[67,70] exit:paragraph[67,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,82] enter:chunk-text[72,81] enter:data[72,81] exit:data[72,81] exit:chunk-text[72,81] exit:paragraph[72,82] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] enter:list-unordered[83,96] enter:list-item[83,96] enter:list-item-prefix[83,84] enter:list-item-marker[83,84] exit:list-item-marker[83,84] exit:list-item-prefix[83,84] enter:chunk-text[88,95] enter:data[88,95] exit:data[88,95] exit:chunk-text[88,95] exit:list-item[83,96] exit:list-unordered[83,96] enter:paragraph[96,100] enter:chunk-text[96,99] enter:data[96,99] exit:data[96,99] exit:chunk-text[96,99] exit:paragraph[96,100] enter:line-ending-blank[100,101] exit:line-ending-blank[100,101] enter:paragraph[101,111] enter:chunk-text[101,110] enter:data[101,110] exit:data[101,110] exit:chunk-text[101,110] exit:paragraph[101,111] enter:line-ending-blank[111,112] exit:line-ending-blank[111,112] enter:list-unordered[112,127] enter:list-item[112,127] enter:list-item-prefix[112,113] enter:list-item-marker[112,113] exit:list-item-marker[112,113] exit:list-item-prefix[112,113] enter:chunk-text[117,126] enter:data[117,126] exit:data[117,126] exit:chunk-text[117,126] exit:list-item[112,127] exit:list-unordered[112,127] enter:paragraph[127,136] enter:chunk-text[127,135] enter:data[127,135] exit:data[127,135] exit:chunk-text[127,135] exit:paragraph[127,136] enter:line-ending-blank[136,137] exit:line-ending-blank[136,137] enter:list-unordered[137,148] enter:list-item[137,148] enter:list-item-prefix[137,138] enter:list-item-marker[137,138] exit:list-item-marker[137,138] exit:list-item-prefix[137,138] enter:chunk-text[139,147] enter:data[139,147] exit:data[139,147] exit:chunk-text[139,147] exit:list-item[137,148] exit:list-unordered[137,148] enter:paragraph[148,157] enter:chunk-text[148,156] enter:data[148,156] exit:data[148,156] exit:chunk-text[148,156] exit:paragraph[148,157] end=157
```

## parses: tree

```
Root[0,157]
  children[0]: List[0,13]
    children: ListItem[0,13]
      children: Paragraph[5,13]
        children[0]: Text[5,8] value="foo"
        children[1]: Text[8,9] value="\n"
        children[2]: Text[9,12] value="bar"
  children[1]: Paragraph[14,24]
    children: Text[14,23] value="paragraph"
  children[2]: List[25,41] value=1 ordered
    children: ListItem[25,41]
      children: Paragraph[31,41]
        children[0]: Text[31,34] value="foo"
        children[1]: Text[34,35] value="\n"
        children[2]: Text[37,40] value="bar"
  children[3]: Paragraph[42,52]
    children: Text[42,51] value="paragraph"
  children[4]: List[53,71]
    children: ListItem[53,71]
      children: List[58,71]
        children: ListItem[58,71]
          children: Paragraph[60,71]
            children[0]: Text[60,66] value="nested"
            children[1]: Text[66,67] value="\n"
            children[2]: Text[67,70] value="baz"
  children[5]: Paragraph[72,82]
    children: Text[72,81] value="paragraph"
  children[6]: List[83,100]
    children: ListItem[83,100]
      children: Blockquote[88,100]
        children: Paragraph[90,100]
          children[0]: Text[90,95] value="quote"
          children[1]: Text[95,96] value="\n"
          children[2]: Text[96,99] value="qux"
  children[7]: Paragraph[101,111]
    children: Text[101,110] value="paragraph"
  children[8]: List[112,127]
    children: ListItem[112,127]
      children: Heading[117,127] value=1
        children: Text[119,126] value="heading"
  children[9]: Paragraph[127,136]
    children: Text[127,135] value="not lazy"
  children[10]: List[137,148]
    children: ListItem[137,148]
      children: Code[139,148] value="code\n" indented
  children[11]: Paragraph[148,157]
    children: Text[148,156] value="not lazy"
```

## prints {"mode":"beautify"}: code

```
- foo
  bar

paragraph

1. foo
   bar

paragraph

* - nested
    baz

paragraph

+ > quote
  > qux

paragraph

- # heading

not lazy

-     code

not lazy
```

## prints {"mode":"copy"}: code

```
-    foo
bar

paragraph

1.    foo
  bar

paragraph

*    - nested
baz

paragraph

+    > quote
qux

paragraph

-    # heading
not lazy

-     code
not lazy

```
