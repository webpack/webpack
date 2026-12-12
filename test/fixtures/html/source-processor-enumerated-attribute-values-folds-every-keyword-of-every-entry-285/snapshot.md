## tokenizes: tokens

```
attr[8,19|21,36|20,21|36,37]" open[0,38|1,7] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,38] name="script" name[1,7] content[38,38] startTag[0,38]
        attributes: Attribute[8,37] name="crossorigin" value="use-credentials" name[8,19] value[21,36]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,38]:expected-doctype-but-got-start-tag warning[38,38]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script crossorigin="use-credentials"></script>
```

## prints {"mode":"minify"}: code

```
<script crossorigin=use-credentials></script>
```

## prints {"mode":"copy"}: code

```
<script crossorigin="use-credentials">
```
