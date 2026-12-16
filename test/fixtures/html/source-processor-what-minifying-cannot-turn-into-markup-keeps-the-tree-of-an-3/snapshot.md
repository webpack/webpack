## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,26|16,24|24,25]/ close[26,37|28,36] attr[40,45|47,63|46,47|63,64]" open[37,65|38,39] end=65
```

## parses: tree

```
Document[0,65]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,37] name="textarea" name[16,24] content[26,26] startTag[15,26] endTag[26,37]
      childNodes[1]: Element[37,65] name="p" name[38,39] content[65,65] startTag[37,65]
        attributes: Attribute[40,64] name="title" value="</textarea><img>" name[40,45] value[47,63]
```

## parses: errors

```
warning[15,26]:non-void-html-element-start-tag-with-trailing-solidus
```

## prints {"mode":"beautify"}: code

```
<!doctype html><textarea /></textarea><p title="</textarea><img>"></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><textarea></textarea><p title="</textarea><img>">
```

## prints {"mode":"copy"}: code

```
<!doctype html><textarea/></textarea><p title="</textarea><img>">
```
