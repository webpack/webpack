## tokenizes: tokens

```
attr[7,11|13,24|12,13|24,25]" open[0,26|1,6] text[26,161] close[161,169|163,168] text[169,171] attr[178,182|184,188|183,184|188,189]" open[171,190|172,177] text[190,325] close[325,333|327,332] text[333,335] attr[342,346|348,352|347,348|352,353]" open[335,354|336,341] text[354,510] close[510,518|512,517] text[518,519] end=519
```

## parses: tree

```
Document[0,519]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,169] name="style" name[1,6] content[26,161] startTag[0,26] endTag[161,169]
        attributes: Attribute[7,25] name="type" value="text/x-scss" name[7,11] value[13,24]
        childNodes: Text[26,161] value="\n  $font-stack:    Helvetica, sans-serif;\n  $primary-color: #333;\n\n  body {\n    font: 100% $font-stack;\n    color: $primary-color;\n  }\n"
      childNodes[1]: Text[169,171] value="\n\n"
      childNodes[2]: Element[171,333] name="style" name[172,177] content[190,325] startTag[171,190] endTag[325,333]
        attributes: Attribute[178,189] name="lang" value="scss" name[178,182] value[184,188]
        childNodes: Text[190,325] value="\n  $font-stack:    Helvetica, sans-serif;\n  $primary-color: #333;\n\n  body {\n    font: 100% $font-stack;\n    color: $primary-color;\n  }\n"
      childNodes[3]: Text[333,335] value="\n\n"
      childNodes[4]: Element[335,518] name="style" name[336,341] content[354,510] startTag[335,354] endTag[510,518]
        attributes: Attribute[342,353] name="lang" value="scss" name[342,346] value[348,352]
        childNodes: Text[354,510] value="\n.someElement {\n    @include bp-medium {\n      display: flex;\n    }\n    \n    @include bp-large {\n      margin-top: 10px;\n      margin-bottom: 10px;\n    }\n}\n"
      childNodes[5]: Text[518,519] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style type="text/x-scss">
  $font-stack:    Helvetica, sans-serif;
  $primary-color: #333;

  body {
    font: 100% $font-stack;
    color: $primary-color;
  }
</style>

<style lang="scss">
  $font-stack:    Helvetica, sans-serif;
  $primary-color: #333;

  body {
    font: 100% $font-stack;
    color: $primary-color;
  }
</style>

<style lang="scss">
.someElement {
    @include bp-medium {
      display: flex;
    }
    
    @include bp-large {
      margin-top: 10px;
      margin-bottom: 10px;
    }
}
</style>

```

## prints {"mode":"minify"}: code

```
<style type=text/x-scss>
  $font-stack:    Helvetica, sans-serif;
  $primary-color: #333;

  body {
    font: 100% $font-stack;
    color: $primary-color;
  }
</style><style lang=scss>
  $font-stack:    Helvetica, sans-serif;
  $primary-color: #333;

  body {
    font: 100% $font-stack;
    color: $primary-color;
  }
</style><style lang=scss>
.someElement {
    @include bp-medium {
      display: flex;
    }
    
    @include bp-large {
      margin-top: 10px;
      margin-bottom: 10px;
    }
}
</style>
```
