## tokenizes: tokens

```
attr[15,28|30,34|29,30|34,35]" open[0,36|1,14] text[36,47] close[47,63|49,62] text[63,64] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,63] name="casesensitive" name[1,14] content[36,47] startTag[0,36] endTag[47,63]
        attributes: Attribute[15,35] name="casesensitive" value="true" name[15,28] value[30,34]
        childNodes: Text[36,47] value="hello world"
      childNodes[1]: Text[63,64] value="\n"
```

## parses: errors

```
warning[0,36]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<CaseSensitive CaseSensitive="true">hello world</CaseSensitive>

```

## prints {"mode":"minify"}: code

```
<casesensitive casesensitive=true>hello world</casesensitive>

```
