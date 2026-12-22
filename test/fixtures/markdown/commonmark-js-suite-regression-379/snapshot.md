## tokenizes: tokens

```
enter:atx-heading[0,10] enter:atx-heading-sequence[0,2] exit:atx-heading-sequence[0,2] enter:atx-heading-text[3,9] enter:chunk-text[3,9] enter:data[3,9] exit:data[3,9] exit:chunk-text[3,9] exit:atx-heading-text[3,9] exit:atx-heading[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-unordered[11,38] enter:list-item[11,34] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,21] enter:data[13,21] exit:data[13,21] exit:chunk-text[13,21] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:chunk-text[25,33] enter:data[25,33] exit:data[25,33] exit:chunk-text[25,33] exit:list-item[11,34] enter:list-item[34,38] enter:list-item-prefix[34,35] enter:list-item-marker[34,35] exit:list-item-marker[34,35] exit:list-item-prefix[34,35] enter:chunk-text[36,37] enter:data[36,37] exit:data[36,37] exit:chunk-text[36,37] exit:list-item[34,38] exit:list-unordered[11,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:atx-heading[40,50] enter:atx-heading-sequence[40,42] exit:atx-heading-sequence[40,42] enter:atx-heading-text[43,49] enter:chunk-text[43,49] enter:data[43,49] exit:data[43,49] exit:chunk-text[43,49] exit:atx-heading-text[43,49] exit:atx-heading[40,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:list-unordered[51,71] enter:list-item[51,67] enter:list-item-prefix[51,52] enter:list-item-marker[51,52] exit:list-item-marker[51,52] exit:list-item-prefix[51,52] enter:chunk-text[53,54] enter:data[53,54] exit:data[53,54] exit:chunk-text[53,54] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:chunk-text[58,66] enter:data[58,66] exit:data[58,66] exit:chunk-text[58,66] exit:list-item[51,67] enter:list-item[67,71] enter:list-item-prefix[67,68] enter:list-item-marker[67,68] exit:list-item-marker[67,68] exit:list-item-prefix[67,68] enter:chunk-text[69,70] enter:data[69,70] exit:data[69,70] exit:chunk-text[69,70] exit:list-item[67,71] exit:list-unordered[51,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:atx-heading[73,83] enter:atx-heading-sequence[73,75] exit:atx-heading-sequence[73,75] enter:atx-heading-text[76,82] enter:chunk-text[76,82] enter:data[76,82] exit:data[76,82] exit:chunk-text[76,82] exit:atx-heading-text[76,82] exit:atx-heading[73,83] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:list-unordered[84,104] enter:list-item[84,100] enter:list-item-prefix[84,85] enter:list-item-marker[84,85] exit:list-item-marker[84,85] exit:list-item-prefix[84,85] enter:chunk-text[86,94] enter:data[86,94] exit:data[86,94] exit:chunk-text[86,94] enter:line-ending-blank[95,96] exit:line-ending-blank[95,96] enter:chunk-text[98,99] enter:data[98,99] exit:data[98,99] exit:chunk-text[98,99] exit:list-item[84,100] enter:list-item[100,104] enter:list-item-prefix[100,101] enter:list-item-marker[100,101] exit:list-item-marker[100,101] exit:list-item-prefix[100,101] enter:chunk-text[102,103] enter:data[102,103] exit:data[102,103] exit:chunk-text[102,103] exit:list-item[100,104] exit:list-unordered[84,104] end=104
```

## parses: tree

```
Root[0,104]
  children[0]: Heading[0,10] value=2
    children: Text[3,9] value="Case 1"
  children[1]: List[11,38]
    children[0]: ListItem[11,34] spread
      children[0]: Definition[13,22] name="aaa" value="aaa" url[20,21]
      children[1]: Definition[25,34] name="aaa" value="aaa" url[32,33]
    children[1]: ListItem[34,38]
      children: Paragraph[36,38]
        children: Text[36,37] value="b"
  children[2]: Heading[40,50] value=2
    children: Text[43,49] value="Case 2"
  children[3]: List[51,71]
    children[0]: ListItem[51,67] spread
      children[0]: Paragraph[53,55]
        children: Text[53,54] value="a"
      children[1]: Definition[58,67] name="aaa" value="aaa" url[65,66]
    children[1]: ListItem[67,71]
      children: Paragraph[69,71]
        children: Text[69,70] value="b"
  children[4]: Heading[73,83] value=2
    children: Text[76,82] value="Case 3"
  children[5]: List[84,104]
    children[0]: ListItem[84,100] spread
      children[0]: Definition[86,95] name="aaa" value="aaa" url[93,94]
      children[1]: Paragraph[98,100]
        children: Text[98,99] value="a"
    children[1]: ListItem[100,104]
      children: Paragraph[102,104]
        children: Text[102,103] value="b"
```

## prints {"mode":"beautify"}: code

```
## Case 1

- [aaa]: /
  
  [aaa]: /
- b

## Case 2

- a
  
  [aaa]: /
- b

## Case 3

- [aaa]: /
  
  a
- b
```

## prints {"mode":"copy"}: code

```
## Case 1

- [aaa]: /

  [aaa]: /
- b


## Case 2

- a

  [aaa]: /
- b


## Case 3

- [aaa]: /

  a
- b

```
