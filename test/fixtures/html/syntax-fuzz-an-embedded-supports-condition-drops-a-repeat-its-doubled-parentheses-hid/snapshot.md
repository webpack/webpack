## tokenizes: tokens

```
open[0,7|1,6] text[7,64] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,64] name="style" name[1,6] content[7,64] startTag[0,7]
        childNodes: Text[7,64] value="@supports()or ((((()))))or (()){@font-feature-values\"\",a{"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[64,64]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<style>@supports()or ((((()))))or (()){@font-feature-values"",a{</style>
```

## prints {"mode":"copy"}: code

```
<style>@supports()or ((((()))))or (()){@font-feature-values"",a{
```
