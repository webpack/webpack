## tokenizes: tokens

```
enter:list-unordered[0,15] enter:list-item[0,15] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] exit:list-item[0,15] exit:list-unordered[0,15] enter:html-flow[15,34] exit:html-flow[15,34] end=34
```

## parses: tree

```
Root[0,34]
  children: List[0,34]
    children: ListItem[0,34] spread
      children[0]: Paragraph[3,7]
        children: Text[3,6] value="foo"
      children[1]: Paragraph[11,15]
        children: Text[11,14] value="bar"
      children[2]: Html[15,34] value="<a href=\"/bar\\/)\">\n"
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
