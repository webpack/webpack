## tokenizes: tokens

```
enter:paragraph[0,140] enter:chunk-text[0,139] enter:data[0,6] exit:data[0,6] enter:html-text[6,84] exit:html-text[6,84] enter:data[84,87] exit:data[84,87] enter:html-text[87,131] exit:html-text[87,131] enter:data[131,132] exit:data[131,132] enter:html-text[132,139] exit:html-text[132,139] exit:chunk-text[0,139] exit:paragraph[0,140] end=140
```

## parses: tree

```
Root[0,140]
  children: Paragraph[0,140]
    children[0]: Text[0,5] value="City:"
    children[1]: Text[5,6] value="\n"
    children[2]: Html[6,84] value="<span itemprop=\"contentLocation\" itemscope itemtype=\"https://schema.org/City\">"
    children[3]: Text[84,85] value="\n"
    children[4]: Html[87,131] value="<meta itemprop=\"name\" content=\"Springfield\">"
    children[5]: Text[131,132] value="\n"
    children[6]: Html[132,139] value="</span>"
```

## prints {"mode":"beautify"}: code

```
City:
<span itemprop="contentLocation" itemscope itemtype="https://schema.org/City">
<meta itemprop="name" content="Springfield">
</span>

```

## prints {"mode":"copy"}: code

```
City:
<span itemprop="contentLocation" itemscope itemtype="https://schema.org/City">
  <meta itemprop="name" content="Springfield">
</span>

```
