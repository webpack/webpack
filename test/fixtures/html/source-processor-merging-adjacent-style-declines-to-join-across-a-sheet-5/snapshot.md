## tokenizes: tokens

```
open[0,7|1,6] text[7,52] close[52,60|54,59] open[60,67|61,66] text[67,79] close[79,87|81,86] end=87
```

## parses: tree

```
Document[0,87]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,60] name="style" name[1,6] content[7,52] startTag[0,7] endTag[52,60]
        childNodes: Text[7,52] value="@\\6e \\61 \\6d \\65 \\73 \\70 \\61 \\63 \\65  url(x);"
      childNodes[1]: Element[60,87] name="style" name[61,66] content[67,79] startTag[60,67] endTag[79,87]
        childNodes: Text[67,79] value="p{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style
  >@\6e \61 \6d \65 \73 \70 \61 \63 \65  url(x);</style
><style>p{color:red}</style>
```

## prints {"mode":"minify"}: code

```
<style>@\6e \61 \6d \65 \73 \70 \61 \63 \65  url(x);</style><style>p{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>@\6e \61 \6d \65 \73 \70 \61 \63 \65  url(x);</style><style>p{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<style>@\6e \61 \6d \65 \73 \70 \61 \63 \65  url(x);</style><style>p{color:red}</style>
```
