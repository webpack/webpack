## tokenizes: tokens

```
enter:atx-heading[0,9] enter:atx-heading-sequence[0,2] exit:atx-heading-sequence[0,2] enter:atx-heading-text[3,8] enter:chunk-text[3,8] enter:data[3,8] exit:data[3,8] exit:chunk-text[3,8] exit:atx-heading-text[3,8] exit:atx-heading[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:list-unordered[10,51] enter:list-item[10,43] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,17] enter:data[12,17] exit:data[12,17] exit:chunk-text[12,17] enter:chunk-text[18,42] enter:data[18,42] exit:data[18,42] exit:chunk-text[18,42] exit:list-item[10,43] enter:list-item[43,51] enter:list-item-prefix[43,44] enter:list-item-marker[43,44] exit:list-item-marker[43,44] exit:list-item-prefix[43,44] enter:chunk-text[45,50] enter:data[45,50] exit:data[45,50] exit:chunk-text[45,50] exit:list-item[43,51] exit:list-unordered[10,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:atx-heading[52,61] enter:atx-heading-sequence[52,54] exit:atx-heading-sequence[52,54] enter:atx-heading-text[55,60] enter:chunk-text[55,60] enter:data[55,60] exit:data[55,60] exit:chunk-text[55,60] exit:atx-heading-text[55,60] exit:atx-heading[52,61] enter:line-ending-blank[61,62] exit:line-ending-blank[61,62] enter:list-unordered[62,103] enter:list-item[62,95] enter:list-item-prefix[62,63] enter:list-item-marker[62,63] exit:list-item-marker[62,63] exit:list-item-prefix[62,63] enter:chunk-text[64,69] enter:data[64,69] exit:data[64,69] exit:chunk-text[64,69] enter:chunk-text[70,94] enter:data[70,94] exit:data[70,94] exit:chunk-text[70,94] exit:list-item[62,95] enter:list-item[95,103] enter:list-item-prefix[95,96] enter:list-item-marker[95,96] exit:list-item-marker[95,96] exit:list-item-prefix[95,96] enter:chunk-text[97,102] enter:data[97,102] exit:data[97,102] exit:chunk-text[97,102] exit:list-item[95,103] exit:list-unordered[62,103] enter:line-ending-blank[103,104] exit:line-ending-blank[103,104] enter:atx-heading[104,113] enter:atx-heading-sequence[104,106] exit:atx-heading-sequence[104,106] enter:atx-heading-text[107,112] enter:chunk-text[107,112] enter:data[107,112] exit:data[107,112] exit:chunk-text[107,112] exit:atx-heading-text[107,112] exit:atx-heading[104,113] enter:line-ending-blank[113,114] exit:line-ending-blank[113,114] enter:list-unordered[114,155] enter:list-item[114,147] enter:list-item-prefix[114,115] enter:list-item-marker[114,115] exit:list-item-marker[114,115] exit:list-item-prefix[114,115] enter:chunk-text[116,121] enter:data[116,121] exit:data[116,121] exit:chunk-text[116,121] enter:chunk-text[122,146] enter:data[122,146] exit:data[122,146] exit:chunk-text[122,146] exit:list-item[114,147] enter:list-item[147,155] enter:list-item-prefix[147,148] enter:list-item-marker[147,148] exit:list-item-marker[147,148] exit:list-item-prefix[147,148] enter:chunk-text[149,154] enter:data[149,154] exit:data[149,154] exit:chunk-text[149,154] exit:list-item[147,155] exit:list-unordered[114,155] enter:line-ending-blank[155,156] exit:line-ending-blank[155,156] enter:atx-heading[156,174] enter:atx-heading-sequence[156,158] exit:atx-heading-sequence[156,158] enter:atx-heading-text[159,173] enter:chunk-text[159,173] enter:data[159,173] exit:data[159,173] exit:chunk-text[159,173] exit:atx-heading-text[159,173] exit:atx-heading[156,174] enter:list-ordered[174,215] enter:list-item[174,207] enter:list-item-prefix[174,176] enter:list-item-value[174,175] exit:list-item-value[174,175] enter:list-item-marker[175,176] exit:list-item-marker[175,176] exit:list-item-prefix[174,176] enter:chunk-text[177,181] enter:data[177,181] exit:data[177,181] exit:chunk-text[177,181] enter:chunk-text[182,206] enter:data[182,206] exit:data[182,206] exit:chunk-text[182,206] exit:list-item[174,207] enter:list-item[207,215] enter:list-item-prefix[207,209] enter:list-item-value[207,208] exit:list-item-value[207,208] enter:list-item-marker[208,209] exit:list-item-marker[208,209] exit:list-item-prefix[207,209] enter:chunk-text[210,214] enter:data[210,214] exit:data[210,214] exit:chunk-text[210,214] exit:list-item[207,215] exit:list-ordered[174,215] end=215
```

## parses: tree

```
Root[0,215]
  children[0]: Heading[0,9] value=2
    children: Text[3,8] value="*list"
  children[1]: List[10,51]
    children[0]: ListItem[10,43]
      children: Paragraph[12,43]
        children[0]: Text[12,17] value="list1"
        children[1]: Text[17,18] value="\n"
        children[2]: Text[18,42] value="*Not list(without space)"
    children[1]: ListItem[43,51]
      children: Paragraph[45,51]
        children: Text[45,50] value="list2"
  children[2]: Heading[52,61] value=2
    children: Text[55,60] value="+list"
  children[3]: List[62,103]
    children[0]: ListItem[62,95]
      children: Paragraph[64,95]
        children[0]: Text[64,69] value="list1"
        children[1]: Text[69,70] value="\n"
        children[2]: Text[70,94] value="+Not list(without space)"
    children[1]: ListItem[95,103]
      children: Paragraph[97,103]
        children: Text[97,102] value="list2"
  children[4]: Heading[104,113] value=2
    children: Text[107,112] value="-list"
  children[5]: List[114,155]
    children[0]: ListItem[114,147]
      children: Paragraph[116,147]
        children[0]: Text[116,121] value="list1"
        children[1]: Text[121,122] value="\n"
        children[2]: Text[122,146] value="-Not list(without space)"
    children[1]: ListItem[147,155]
      children: Paragraph[149,155]
        children: Text[149,154] value="list2"
  children[6]: Heading[156,174] value=2
    children: Text[159,173] value="number(1.)list"
  children[7]: List[174,215] value=1 ordered
    children[0]: ListItem[174,207]
      children: Paragraph[177,207]
        children[0]: Text[177,181] value="list"
        children[1]: Text[181,182] value="\n"
        children[2]: Text[182,206] value="1.Notlist(without space)"
    children[1]: ListItem[207,215]
      children: Paragraph[210,215]
        children: Text[210,214] value="list"
```

## prints {"mode":"beautify"}: code

```
## *list

* list1
  *Not list(without space)
* list2

## +list

+ list1
  +Not list(without space)
+ list2

## -list

- list1
  -Not list(without space)
- list2

## number(1.)list

1. list
   1.Notlist(without space)
2. list
```

## prints {"mode":"copy"}: code

```
## *list

* list1
*Not list(without space)
* list2

## +list

+ list1
+Not list(without space)
+ list2

## -list

- list1
-Not list(without space)
- list2

## number(1.)list
1. list
1.Notlist(without space)
1. list

```
