## tokenizes: tokens

```
attr[8,13|15,112|14,15|112,113]" open[0,114|1,7] close[114,123|116,122] text[123,125] attr[133,138|140,237|139,140|237,238]" open[125,239|126,132] close[239,248|241,247] text[248,249] end=249
```

## parses: tree

```
Document[0,249]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,123] name="my-tag" name[1,7] content[114,114] startTag[0,114] endTag[114,123]
        attributes: Attribute[8,113] name="class" value="__prefix1__foo __prefix1__bar __prefix2__foo prefix2 prefix2--something --prefix2--something-else" name[8,13] value[15,112]
      childNodes[1]: Text[123,125] value="\n\n"
      childNodes[2]: Element[125,248] name="my-tag" name[126,132] content[239,239] startTag[125,239] endTag[239,248]
        attributes: Attribute[133,238] name="class" value="--prefix1--foo --prefix1--bar --prefix2--foo prefix2 prefix2__something __prefix2__something_else" name[133,138] value[140,237]
      childNodes[3]: Text[248,249] value="\n"
```

## parses: errors

```
warning[0,114]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<my-tag
  class="__prefix1__foo __prefix1__bar __prefix2__foo prefix2 prefix2--something --prefix2--something-else"
></my-tag>

<my-tag
  class="--prefix1--foo --prefix1--bar --prefix2--foo prefix2 prefix2__something __prefix2__something_else"
></my-tag>

```

## prints {"mode":"minify"}: code

```
<my-tag class="__prefix1__foo __prefix1__bar __prefix2__foo prefix2 prefix2--something --prefix2--something-else"></my-tag>

<my-tag class="--prefix1--foo --prefix1--bar --prefix2--foo prefix2 prefix2__something __prefix2__something_else"></my-tag>

```

## prints {"mode":"copy"}: code

```
<my-tag class="__prefix1__foo __prefix1__bar __prefix2__foo prefix2 prefix2--something --prefix2--something-else"></my-tag>

<my-tag class="--prefix1--foo --prefix1--bar --prefix2--foo prefix2 prefix2__something __prefix2__something_else"></my-tag>

```
