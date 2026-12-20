## tokenizes: tokens

```
attr[7,15|17,25|16,17|25,26]" attr[27,35|37,41|36,37|41,42]" open[0,43|1,6] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,43] name="input" selfClosing name[1,6] content[43,43] startTag[0,43]
        attributes[0]: Attribute[7,26] name="disabled" value="disabled" name[7,15] value[17,25]
        attributes[1]: Attribute[27,42] name="tabindex" value=" 03 " name[27,35] value[37,41]
```

## parses: errors

```
warning[0,43]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input disabled="disabled" tabindex=" 03 " />
```

## prints {"mode":"minify"}: code

```
<input disabled tabindex=3>
```

## prints {"mode":"minify","transforms":{"collapseBooleanAttributes":false}}: code

```
<input disabled=disabled tabindex=3>
```

## prints {"mode":"copy"}: code

```
<input disabled="disabled" tabindex=" 03 ">
```
