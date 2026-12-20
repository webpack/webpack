## tokenizes: tokens

```
attr[5,10|12,178|11,12|178,179]" open[0,180|1,4] text[180,183] close[183,189|185,188] text[189,191] attr[197,202|204,242|203,204|242,243]" open[191,244|192,195] text[244,245] attr[251,256|258,332|257,258|332,333]" open[245,335|246,249] text[335,336] attr[342,347|349,432|348,349|432,433]" open[336,434|337,340] text[434,435] close[435,441|437,440] close[441,447|443,446] text[447,448] close[448,454|450,453] text[454,455] end=455
```

## parses: tree

```
Document[0,455]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,189] name="div" name[1,4] content[180,183] startTag[0,180] endTag[183,189]
        attributes: Attribute[5,179] name="class" value="ProviderMeasuresContainer__heading-row\n  d-flex\n  flex-column flex-lg-row\n  justify-content-start justify-content-lg-between\n  align-items-start align-items-lg-center" name[5,10] value[12,178]
        childNodes: Text[180,183] value="Foo"
      childNodes[1]: Text[189,191] value="\n\n"
      childNodes[2]: Element[191,454] name="div" name[192,195] content[244,448] startTag[191,244] endTag[448,454]
        attributes: Attribute[197,243] name="class" value="a-bem-block a-bem-block--with-modifer " name[197,202] value[204,242]
        childNodes[0]: Text[244,245] value="\n"
        childNodes[1]: Element[245,447] name="div" name[246,249] content[335,441] startTag[245,335] endTag[441,447]
          attributes: Attribute[251,333] name="class" value="a-bem-block__element a-bem-block__element--with-modifer also-another-block" name[251,256] value[258,332]
          childNodes[0]: Text[335,336] value="\n"
          childNodes[1]: Element[336,441] name="div" name[337,340] content[434,435] startTag[336,434] endTag[435,441]
            attributes: Attribute[342,433] name="class" value="a-bem-block__element a-bem-block__element--with-modifer also-another-block__element" name[342,347] value[349,432]
            childNodes: Text[434,435] value="\n"
        childNodes[2]: Text[447,448] value=" "
      childNodes[3]: Text[454,455] value="\n"
```

## parses: errors

```
warning[0,180]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div
  class="ProviderMeasuresContainer__heading-row d-flex flex-column flex-lg-row justify-content-start justify-content-lg-between align-items-start align-items-lg-center"
  >Foo</div
>

<div class="a-bem-block a-bem-block--with-modifer">
<div
    class="a-bem-block__element a-bem-block__element--with-modifer also-another-block"
  >
<div
      class="a-bem-block__element a-bem-block__element--with-modifer also-another-block__element"
    >
</div></div> </div>

```

## prints {"mode":"minify"}: code

```
<div class="ProviderMeasuresContainer__heading-row d-flex flex-column flex-lg-row justify-content-start justify-content-lg-between align-items-start align-items-lg-center">Foo</div>

<div class="a-bem-block a-bem-block--with-modifer">
<div class="a-bem-block__element a-bem-block__element--with-modifer also-another-block">
<div class="a-bem-block__element a-bem-block__element--with-modifer also-another-block__element">
</div></div> </div>

```

## prints {"mode":"copy"}: code

```
<div class="ProviderMeasuresContainer__heading-row
  d-flex
  flex-column flex-lg-row
  justify-content-start justify-content-lg-between
  align-items-start align-items-lg-center">Foo</div>

<div  class="a-bem-block a-bem-block--with-modifer ">
<div  class="a-bem-block__element a-bem-block__element--with-modifer also-another-block" >
<div  class="a-bem-block__element a-bem-block__element--with-modifer also-another-block__element">
</div></div> </div>

```
