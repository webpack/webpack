## tokenizes: tokens

```
open[0,7|1,6] text[7,227] close[227,235|229,234] open[235,238|236,237] text[238,242] close[242,246|244,245] end=246
```

## parses: tree

```
Document[0,246]
  childNodes[0]: Element[0,235] name="style" name[1,6] content[7,227] startTag[0,7] endTag[227,235]
    childNodes: Text[7,227] value=".icon { background: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cstyle%3Ea%7Bfill%3Ared%7D%3C%2Fstyle%3E%3Cpath%20d%3D%22M010%20020L010%20030L040%20030%22%2F%3E%3C%2Fsvg%3E\") }"
  childNodes[1]: Element[235,246] name="p" name[236,237] content[238,242] startTag[235,238] endTag[242,246]
    childNodes: Text[238,242] value="tail"
```

## prints {"xml":true,"mode":"minify"}: code

```
<style>.icon { background: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cstyle%3Ea%7Bfill%3Ared%7D%3C%2Fstyle%3E%3Cpath%20d%3D%22M010%20020L010%20030L040%20030%22%2F%3E%3C%2Fsvg%3E") }</style><p>tail</p>
```
