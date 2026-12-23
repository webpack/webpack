## tokenizes: tokens

```
enter:atx-heading[0,7] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,6] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] exit:atx-heading-text[2,6] exit:atx-heading[0,7] enter:list-unordered[7,41] enter:list-item[7,41] enter:list-item-prefix[7,8] enter:list-item-marker[7,8] exit:list-item-marker[7,8] exit:list-item-prefix[7,8] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] enter:chunk-text[22,40] enter:html-text[22,40] exit:html-text[22,40] exit:chunk-text[22,40] exit:list-item[7,41] exit:list-unordered[7,41] end=41
```

## parses: tree

```
Root[0,41]
  children[0]: Heading[0,7] value=1
    children: Text[2,6] value="foo#"
  children[1]: List[7,41]
    children: ListItem[7,41] spread
      children[0]: Paragraph[10,14]
        children: Text[10,13] value="foo"
      children[1]: Paragraph[18,41]
        children[0]: Text[18,21] value="bar"
        children[1]: Text[21,22] value="\n"
        children[2]: Html[22,40] value="<a href=\"/bar\\/)\">"
```

## prints {"mode":"beautify"}: code

```
# foo#

-  foo
   
   bar
<a href="/bar\/)">

```

## prints {"mode":"copy"}: code

```
# foo#
-  foo

   bar
<a href="/bar\/)">

```
