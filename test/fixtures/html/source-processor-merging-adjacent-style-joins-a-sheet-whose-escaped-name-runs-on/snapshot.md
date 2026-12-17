## tokenizes: tokens

```
open[0,7|1,6] text[7,19] close[19,27|21,26] open[27,34|28,33] text[34,90] close[90,98|92,97] open[98,105|99,104] text[105,153] close[153,161|155,160] end=161
```

## parses: tree

```
Document[0,161]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,27] name="style" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Text[7,19] value="a{color:red}"
      childNodes[1]: Element[27,98] name="style" name[28,33] content[34,90] startTag[27,34] endTag[90,98]
        childNodes: Text[34,90] value="@\\6e \\61 \\6d \\65 \\73 \\70 \\61 \\63 \\65 url(x);p{color:red}"
      childNodes[2]: Element[98,161] name="style" name[99,104] content[105,153] startTag[98,105] endTag[153,161]
        childNodes: Text[105,153] value="@\\69 \\6d \\70 \\6f \\72 \\74 url(x.css);b{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style
  >a{color:red}</style
><style
  >@\6e \61 \6d \65 \73 \70 \61 \63 \65 url(x);p{color:red}</style
><style>@\69 \6d \70 \6f \72 \74 url(x.css);b{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{color:red}@\6e \61 \6d \65 \73 \70 \61 \63 \65 url(x);p{color:red}@\69 \6d \70 \6f \72 \74 url(x.css);b{color:red}</style>
```

## prints {"mode":"minify"}: code

```
<style>a{color:red}</style><style>@\6e \61 \6d \65 \73 \70 \61 \63 \65 url(x);p{color:red}</style><style>@\69 \6d \70 \6f \72 \74 url(x.css);b{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<style>a{color:red}</style><style>@\6e \61 \6d \65 \73 \70 \61 \63 \65 url(x);p{color:red}</style><style>@\69 \6d \70 \6f \72 \74 url(x.css);b{color:red}</style>
```
