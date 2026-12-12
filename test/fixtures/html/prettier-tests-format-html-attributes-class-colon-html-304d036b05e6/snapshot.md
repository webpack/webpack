## tokenizes: tokens

```
attr[8,13|15,147|14,15|147,148]" open[0,149|1,7] close[149,158|151,157] text[158,159] end=159
```

## parses: tree

```
Document[0,159]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,158] name="my-tag" name[1,7] content[149,149] startTag[0,149] endTag[149,158]
        attributes: Attribute[8,148] name="class" value="md:foo-bg md:foo-color md:foo--sub-bg md:foo--sub-color xl:foo xl:prefix2 --prefix2--something-else unrelated_class_to_fill_80_chars" name[8,13] value[15,147]
      childNodes[1]: Text[158,159] value="\n"
```

## parses: errors

```
warning[0,149]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<my-tag
  class="md:foo-bg md:foo-color md:foo--sub-bg md:foo--sub-color xl:foo xl:prefix2 --prefix2--something-else unrelated_class_to_fill_80_chars"
></my-tag>

```

## prints {"mode":"minify"}: code

```
<my-tag class="md:foo-bg md:foo-color md:foo--sub-bg md:foo--sub-color xl:foo xl:prefix2 --prefix2--something-else unrelated_class_to_fill_80_chars"></my-tag>

```

## prints {"mode":"copy"}: code

```
<my-tag class="md:foo-bg md:foo-color md:foo--sub-bg md:foo--sub-color xl:foo xl:prefix2 --prefix2--something-else unrelated_class_to_fill_80_chars"></my-tag>

```
