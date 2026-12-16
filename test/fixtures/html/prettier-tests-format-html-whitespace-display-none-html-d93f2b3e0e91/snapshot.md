## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,26|28,42|27,28|42,43]" open[15,44|16,20] open[44,50|45,49] attr[56,63|65,70|64,65|70,71]" open[50,72|51,55] open[72,79|73,78] text[79,87] close[87,95|89,94] attr[101,105|107,118|106,107|118,119]" attr[120,127|129,139|128,129|139,140]" open[95,141|96,100] close[141,148|143,147] close[148,155|150,154] text[155,156] end=156
```

## parses: tree

```
Document[0,156]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,156] name="html" name[16,20] content[44,156] startTag[15,44]
    attributes: Attribute[21,43] name="class" value="no-js mY-ClAsS" name[21,26] value[28,42]
    childNodes[0]: Element[44,141] name="head" name[45,49] content[50,141] startTag[44,50]
      childNodes[0]: Element[50,72] name="meta" selfClosing name[51,55] content[72,72] startTag[50,72]
        attributes: Attribute[56,71] name="charset" value="utf-8" name[56,63] value[65,70]
      childNodes[1]: Element[72,95] name="title" name[73,78] content[79,87] startTag[72,79] endTag[87,95]
        childNodes: Text[79,87] value="My tITlE"
      childNodes[2]: Element[95,141] name="meta" selfClosing name[96,100] content[141,141] startTag[95,141]
        attributes[0]: Attribute[101,119] name="name" value="description" name[101,105] value[107,118]
        attributes[1]: Attribute[120,140] name="content" value="My CoNtEnT" name[120,127] value[129,139]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[155,156] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html class="no-js mY-ClAsS"
  ><head
    ><meta charset="utf-8" /><title>My tITlE</title
    ><meta name="description" content="My CoNtEnT" /></head
  ><body>
</body></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><html class="no-js mY-ClAsS"><head><meta charset=utf-8><title>My tITlE</title><meta name=description content="My CoNtEnT"></head><body>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><HTML CLASS="no-js mY-ClAsS"><HEAD><META CHARSET="utf-8"><TITLE>My tITlE</TITLE><META NAME="description" content="My CoNtEnT"></HEAD></HTML>

```
