## tokenizes: tokens

```
enter:paragraph[0,50] enter:chunk-text[0,49] enter:data[0,47] exit:data[0,47] enter:data[47,49] exit:data[47,49] exit:chunk-text[0,49] exit:paragraph[0,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:paragraph[51,105] enter:chunk-text[51,104] enter:data[51,104] exit:data[51,104] exit:chunk-text[51,104] exit:paragraph[51,105] end=105
```

## parses: tree

```
Root[0,105]
  children[0]: Paragraph[0,50]
    children: LinkReference[0,49] name="這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落" value="這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落"
      children: Text[1,46] value="這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落"
  children[1]: Definition[51,105] name="這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落" value="這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落" url[100,104]
```

## prints {"mode":"beautify"}: code

```
[這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落][]

[這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落]: /abc
```

## prints {"mode":"copy"}: code

```
[這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落][]

[這是一段很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長很長的段落]: /abc

```
