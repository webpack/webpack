## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,4] exit:data[0,4] enter:data[4,5] exit:data[4,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,10] enter:chunk-text[7,9] enter:data[7,9] exit:data[7,9] exit:chunk-text[7,9] exit:paragraph[7,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-unordered[11,17] enter:list-item[11,17] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] exit:list-item[11,17] exit:list-unordered[11,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,22] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] exit:paragraph[18,22] enter:html-flow[22,27] exit:html-flow[22,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,36] enter:chunk-text[28,35] enter:data[28,35] exit:data[28,35] exit:chunk-text[28,35] exit:paragraph[28,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:html-flow[37,48] exit:html-flow[37,48] end=48
```

## parses: tree

```
Root[0,48]
  children[0]: Paragraph[0,6]
    children: Text[0,5] value="<div["
  children[1]: Paragraph[7,10]
    children: Text[7,9] value="<a"
  children[2]: List[11,17]
    children: ListItem[11,17]
      children: Paragraph[13,17]
        children: Text[13,16] value="<di"
  children[3]: Paragraph[18,22]
    children: Text[18,21] value="foo"
  children[4]: Html[22,27] value="<div\n"
  children[5]: Paragraph[28,36]
    children: Text[28,35] value="</    x"
  children[6]: Html[37,48] value="<div\n*foo*\n"
```

## prints {"mode":"beautify"}: code

```
<div[

<a

- <di

foo

<div

</    x

<div
*foo*

```

## prints {"mode":"copy"}: code

```
<div[

<a

- <di

foo
<div

</    x

<div
*foo*

```
