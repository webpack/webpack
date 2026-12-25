## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,91] enter:chunk-text[7,90] enter:data[7,48] exit:data[7,48] enter:label-image[48,90] enter:label-marker[48,49] exit:label-marker[48,49] enter:label-link[49,58] enter:label-marker[49,50] exit:label-marker[49,50] enter:label-text[50,57] enter:chunk-text[50,57] enter:data[50,57] exit:data[50,57] exit:chunk-text[50,57] exit:label-text[50,57] enter:label-marker[57,58] exit:label-marker[57,58] exit:label-link[49,58] enter:resource[58,90] enter:resource-destination[59,77] exit:resource-destination[59,77] enter:resource-title[80,85] exit:resource-title[80,85] exit:resource[58,90] exit:label-image[48,90] exit:chunk-text[7,90] exit:paragraph[7,91] enter:list-ordered[91,103] enter:list-item[91,103] enter:list-item-prefix[91,93] enter:list-item-value[91,92] exit:list-item-value[91,92] enter:list-item-marker[92,93] exit:list-item-marker[92,93] exit:list-item-prefix[91,93] enter:chunk-text[94,102] enter:data[94,102] exit:data[94,102] exit:chunk-text[94,102] exit:list-item[91,103] exit:list-ordered[91,103] end=103
```

## parses: tree

```
Root[0,103]
  children[0]: Paragraph[0,6]
    children: LinkReference[0,5] name="foo" value="foo"
      children: Text[1,4] value="foo"
  children[1]: Definition[7,45] name="foo" value="foo" url[14,28] title[30,43]
  children[2]: Paragraph[45,91]
    children[0]: Text[45,48] value="My "
    children[1]: Image[48,90] url[59,77] title[80,85]
      children: Text[50,57] value="foo bar"
  children[3]: List[91,103] value=1 ordered
    children: ListItem[91,103]
      children: List[94,103]
        children: ListItem[94,103]
          children: List[96,103] value=2 ordered
            children: ListItem[96,103]
              children: Paragraph[99,103]
                children: Text[99,102] value="foo"
```

## prints {"mode":"beautify"}: code

```
[foo]

[foo]: /föö "föö"

My ![foo bar](/path/to/train.jpg "title")

1. - 2. foo
```

## prints {"mode":"copy"}: code

```
[foo]

[foo]: /f&ouml;&ouml; "f&ouml;&ouml;"
My ![foo bar](/path/to/train.jpg  "title"   )
1. - 2. foo

```
