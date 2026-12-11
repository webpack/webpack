## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,11] exit:line-ending-blank[8,11] enter:paragraph[11,35] enter:chunk-text[11,34] enter:data[11,34] exit:data[11,34] exit:chunk-text[11,34] exit:paragraph[11,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,40] enter:chunk-text[36,39] enter:data[36,39] exit:data[36,39] exit:chunk-text[36,39] exit:paragraph[36,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,54] enter:chunk-text[41,53] enter:data[41,53] exit:data[41,53] exit:chunk-text[41,53] exit:paragraph[41,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] end=55
```

## parses: tree

```
Root[0,55]
  children[0]: Paragraph[0,8]
    children: Text[0,7] value="---yaml"
  children[1]: Paragraph[11,35]
    children[0]: Text[11,23] value="title: Hello"
    children[1]: Text[23,24] value="\n"
    children[2]: Text[24,34] value="slug: home"
  children[2]: Paragraph[36,40]
    children: Text[36,39] value="..."
  children[3]: Paragraph[41,54]
    children: Text[41,53] value="Hello world!"
```

## prints {"mode":"beautify"}: code

```
---yaml

title: Hello
slug: home

...

Hello world!
```

## prints {"mode":"copy"}: code

```
---yaml
  
title: Hello
slug: home

...

Hello world!


```
