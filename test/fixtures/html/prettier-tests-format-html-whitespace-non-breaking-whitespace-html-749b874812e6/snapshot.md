## tokenizes: tokens

```
comment[0,27|4,24|0,4]<!-- text[27,28] open[28,34|29,33] text[34,147] close[147,154|149,153] text[154,155] comment[155,188|159,185|155,159]<!-- text[188,189] open[189,195|190,194] text[195,308] close[308,315|310,314] text[315,316] comment[316,356|320,353|316,320]<!-- text[356,357] open[357,363|358,362] text[363,374] close[374,381|376,380] text[381,382] end=382
```

## parses: tree

```
Document[0,382]
  childNodes[0]: Comment[0,27] value=" normal whitespaces "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[28,154] name="span" name[29,33] content[34,147] startTag[28,34] endTag[147,154]
        childNodes: Text[34,147] value="Nihil aut odit omnis. Quam maxime est molestiae. Maxime dolorem dolores voluptas quaerat ut qui sunt vitae error."
      childNodes[1]: Text[154,155] value="\n"
      childNodes[2]: Comment[155,188] value=" non-breaking whitespaces "
      childNodes[3]: Text[188,189] value="\n"
      childNodes[4]: Element[189,315] name="span" name[190,194] content[195,308] startTag[189,195] endTag[308,315]
        childNodes: Text[195,308] value="Nihil aut odit omnis. Quam maxime est molestiae. Maxime dolorem dolores voluptas quaerat ut qui sunt vitae error."
      childNodes[5]: Text[315,316] value="\n"
      childNodes[6]: Comment[316,356] value=" non-breaking narrow whitespaces "
      childNodes[7]: Text[356,357] value="\n"
      childNodes[8]: Element[357,381] name="span" name[358,362] content[363,374] startTag[357,363] endTag[374,381]
        childNodes: Text[363,374] value="Prix : 32 €"
      childNodes[9]: Text[381,382] value="\n"
```

## parses: errors

```
warning[28,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- normal whitespaces -->
<span
  >Nihil aut odit omnis. Quam maxime est molestiae. Maxime dolorem dolores voluptas quaerat ut qui sunt vitae error.</span
>
<!-- non-breaking whitespaces -->
<span
  >Nihil aut odit omnis. Quam maxime est molestiae. Maxime dolorem dolores voluptas quaerat ut qui sunt vitae error.</span
>
<!-- non-breaking narrow whitespaces -->
<span>Prix : 32 €</span>

```

## prints {"mode":"minify"}: code

```
<span>Nihil aut odit omnis. Quam maxime est molestiae. Maxime dolorem dolores voluptas quaerat ut qui sunt vitae error.</span>

<span>Nihil aut odit omnis. Quam maxime est molestiae. Maxime dolorem dolores voluptas quaerat ut qui sunt vitae error.</span>

<span>Prix : 32 €</span>

```

## prints {"mode":"copy"}: code

```
<!-- normal whitespaces -->
<span>Nihil aut odit omnis. Quam maxime est molestiae. Maxime dolorem dolores voluptas quaerat ut qui sunt vitae error.</span>
<!-- non-breaking whitespaces -->
<span>Nihil aut odit omnis. Quam maxime est molestiae. Maxime dolorem dolores voluptas quaerat ut qui sunt vitae error.</span>
<!-- non-breaking narrow whitespaces -->
<span>Prix : 32 €</span>

```
