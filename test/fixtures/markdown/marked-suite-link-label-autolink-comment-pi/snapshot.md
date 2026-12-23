## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,39] enter:chunk-text[1,38] enter:data[1,2] exit:data[1,2] enter:autolink[2,16] enter:autolink-email[3,15] exit:autolink-email[3,15] exit:autolink[2,16] enter:data[16,17] exit:data[16,17] enter:html-text[17,38] exit:html-text[17,38] exit:chunk-text[1,38] exit:paragraph[1,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,76] enter:chunk-text[40,75] enter:data[40,41] exit:data[40,41] enter:autolink[41,53] enter:autolink-email[42,52] exit:autolink-email[42,52] exit:autolink[41,53] enter:data[53,54] exit:data[53,54] enter:html-text[54,75] exit:html-text[54,75] exit:chunk-text[40,75] exit:paragraph[40,76] end=76
```

## parses: tree

```
Root[0,76]
  children[0]: Paragraph[1,39]
    children[0]: Text[1,2] value="["
    children[1]: Link[2,16] autolink email url[3,15]
      children: Text[3,15] value="!--a`b@c.com"
    children[2]: Text[16,17] value=" "
    children[3]: Html[17,38] value="<span title=\"` ](x)\">"
  children[1]: Paragraph[40,76]
    children[0]: Text[40,41] value="["
    children[1]: Link[41,53] autolink email url[42,52]
      children: Text[42,52] value="?a`b@c.com"
    children[2]: Text[53,54] value=" "
    children[3]: Html[54,75] value="<span title=\"` ](x)\">"
```

## prints {"mode":"beautify"}: code

```
[<!--a`b@c.com> <span title="` ](x)">

[<?a`b@c.com> <span title="` ](x)">

```

## prints {"mode":"copy"}: code

```

[<!--a`b@c.com> <span title="` ](x)">

[<?a`b@c.com> <span title="` ](x)">

```
