## tokenizes: tokens

```
attr[5,16|18,22|17,18|22,23]" attr[24,29|31,142|30,31|142,143]" open[0,144|1,4] text[144,157] attr[163,168|170,204|169,170|204,205]" open[157,206|158,162] text[206,207] close[207,214|209,213] text[214,215] close[215,221|217,220] text[221,222] end=222
```

## parses: tree

```
Document[0,222]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,221] name="div" name[1,4] content[144,215] startTag[0,144] endTag[215,221]
        attributes[0]: Attribute[5,23] name="aria-hidden" value="true" name[5,16] value[18,22]
        attributes[1]: Attribute[24,143] name="class" value="border rounded-1 flex-shrink-0 bg-gray px-1 text-gray-light ml-1 f6 d-none d-on-nav-focus js-jump-to-badge-jump" name[24,29] value[31,142]
        childNodes[0]: Text[144,157] value="\n  Jump to\n  "
        childNodes[1]: Element[157,214] name="span" name[158,162] content[206,207] startTag[157,206] endTag[207,214]
          attributes: Attribute[163,205] name="class" value="d-inline-block ml-1 v-align-middle" name[163,168] value[170,204]
          childNodes: Text[206,207] value="x"
        childNodes[2]: Text[214,215] value="\n"
      childNodes[1]: Text[221,222] value="\n"
```

## parses: errors

```
warning[0,144]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div
  aria-hidden="true"
  class="border rounded-1 flex-shrink-0 bg-gray px-1 text-gray-light ml-1 f6 d-none d-on-nav-focus js-jump-to-badge-jump"
>
  Jump to
  <span class="d-inline-block ml-1 v-align-middle">x</span>
</div>

```

## prints {"mode":"minify"}: code

```
<div aria-hidden=true class="border rounded-1 flex-shrink-0 bg-gray px-1 text-gray-light ml-1 f6 d-none d-on-nav-focus js-jump-to-badge-jump">
  Jump to
  <span class="d-inline-block ml-1 v-align-middle">x</span>
</div>

```

## prints {"mode":"copy"}: code

```
<div aria-hidden="true" class="border rounded-1 flex-shrink-0 bg-gray px-1 text-gray-light ml-1 f6 d-none d-on-nav-focus js-jump-to-badge-jump">
  Jump to
  <span class="d-inline-block ml-1 v-align-middle">x</span>
</div>

```
