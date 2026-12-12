## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] warning[19,20]:invalid-first-character-of-tag-name text[18,34] close[34,38|36,37] attr[41,46|48,64|47,48|64,65]' open[38,66|39,40] text[66,67] close[67,71|69,70] end=71
```

## parses: tree

```
Document[0,71]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,38] name="p" name[16,17] content[18,34] startTag[15,18] endTag[34,38]
        childNodes: Text[18,34] value="<%= a %> & b"
      childNodes[1]: Element[38,71] name="a" name[39,40] content[66,67] startTag[38,66] endTag[67,71]
        attributes: Attribute[41,65] name="title" value="<?php c ' ?>" name[41,46] value[48,64]
        childNodes: Text[66,67] value="x"
```

## parses: errors

```
warning[19,20]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p>&lt;%= a %&gt; &amp; b</p><a title='<?php c &#39; ?>'>x</a>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p><%= a %> & b</p><a title="<?php c ' ?>">x</a>
```

## prints {"mode":"copy"}: code

```
<!doctype html><p><%= a %> &amp; b</p><a title='<?php c &#39; ?>'>x</a>
```
