## tokenizes: tokens

```
enter:list-unordered[0,34] enter:list-item[0,34] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] enter:chunk-text[15,33] enter:html-text[15,33] exit:html-text[15,33] exit:chunk-text[15,33] exit:list-item[0,34] exit:list-unordered[0,34] end=34
```

## parses: tree

```
Root[0,34]
  children: List[0,34]
    children: ListItem[0,34] spread
      children[0]: Paragraph[3,7]
        children: Text[3,6] value="foo"
      children[1]: Paragraph[11,34]
        children[0]: Text[11,14] value="bar"
        children[1]: Text[14,15] value="\n"
        children[2]: Html[15,33] value="<a href=\"/bar\\/)\">"
```

## prints {"mode":"beautify"}: code

```
-  foo
   
   bar
<a href="/bar\/)">

```

## prints {"mode":"copy"}: code

```
-  foo

   bar
<a href="/bar\/)">

```
