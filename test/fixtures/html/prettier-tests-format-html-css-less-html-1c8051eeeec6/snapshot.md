## tokenizes: tokens

```
attr[7,11|13,22|12,13|22,23]" open[0,24|1,6] text[24,123] close[123,131|125,130] text[131,133] attr[140,144|146,150|145,146|150,151]" open[133,152|134,139] text[152,251] close[251,259|253,258] text[259,260] end=260
```

## parses: tree

```
Document[0,260]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,131] name="style" name[1,6] content[24,123] startTag[0,24] endTag[123,131]
        attributes: Attribute[7,23] name="type" value="text/less" name[7,11] value[13,22]
        childNodes: Text[24,123] value="\n  @nice-blue: #5B83AD;\n  @light-blue: @nice-blue + #111;\n\n  #header {\n    color: @light-blue;\n  }\n"
      childNodes[1]: Text[131,133] value="\n\n"
      childNodes[2]: Element[133,259] name="style" name[134,139] content[152,251] startTag[133,152] endTag[251,259]
        attributes: Attribute[140,151] name="lang" value="less" name[140,144] value[146,150]
        childNodes: Text[152,251] value="\n  @nice-blue: #5B83AD;\n  @light-blue: @nice-blue + #111;\n\n  #header {\n    color: @light-blue;\n  }\n"
      childNodes[3]: Text[259,260] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style type="text/less">
  @nice-blue: #5B83AD;
  @light-blue: @nice-blue + #111;

  #header {
    color: @light-blue;
  }
</style>

<style lang="less">
  @nice-blue: #5B83AD;
  @light-blue: @nice-blue + #111;

  #header {
    color: @light-blue;
  }
</style>

```

## prints {"mode":"minify"}: code

```
<style type=text/less>
  @nice-blue: #5B83AD;
  @light-blue: @nice-blue + #111;

  #header {
    color: @light-blue;
  }
</style><style lang=less>
  @nice-blue: #5B83AD;
  @light-blue: @nice-blue + #111;

  #header {
    color: @light-blue;
  }
</style>
```
