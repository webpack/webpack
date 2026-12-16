## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,34|36,45|35,36|45,46]" open[21,47|22,26] open[47,54|48,53] text[54,55] close[55,63|57,62] attr[71,78|80,85|79,80|85,86]" attr[87,90|92,96|91,92|96,97]" open[63,98|64,70] close[98,107|100,106] end=107
```

## parses: tree

```
Document[0,107]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,107] name="head" name[16,20] content[21,107] startTag[15,21]
      childNodes[0]: Element[21,47] name="meta" selfClosing name[22,26] content[47,47] startTag[21,47]
        attributes: Attribute[27,46] name="charset" value="UTF-8" name[27,34] value[36,45]
      childNodes[1]: Element[47,63] name="title" name[48,53] content[54,55] startTag[47,54] endTag[55,63]
        childNodes: Text[54,55] value="t"
      childNodes[2]: Element[63,107] name="script" name[64,70] content[98,98] startTag[63,98] endTag[98,107]
        attributes[0]: Attribute[71,86] name="charset" value="utf-8" name[71,78] value[80,85]
        attributes[1]: Attribute[87,97] name="src" value="a.js" name[87,90] value[92,96]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta charset="&#85;TF-8" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=UTF-8><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta charset=UTF-8><title>t</title><script src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta charset="&#85;TF-8"><title>t</title><script charset="utf-8" src="a.js"></script>
```
