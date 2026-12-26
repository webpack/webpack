## tokenizes: tokens

```
length 2752774, sha256 3f3d6a2120341a79
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,34|28,33] open[34,38|35,37] open[38,42|39,41] text[42,43] close[43,48|45,47] close[48,53|50,52] close[53,61|55,60] open[61,6
…
425008,425009] close[425009,425014|425011,425013] close[425014,425019|425016,425018] close[425019,425027|425021,425026] close[425027,425034|425029,425033] close[425034,425041|425036,425040] end=425041
```

## parses: tree

```
length 7034180, sha256 1438002410dc0a3c
Document[0,425041]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,425041] name="html" name[16,20] content[21,425034] startTag[15,21] endTag[425034,425041]
    childNodes[0]: El
…
           childNodes: Element[425004,425014] name="td" name[425005,425007] content[425008,425009] startTag[425004,425008] endTag[425009,425014]
              childNodes: Text[425008,425009] value="a"
```

## prints {"mode":"beautify"}: code

```
length 487548, sha256 dad3fd1e811911f4
<!doctype html><html
  ><body
    ><table><tr><td>a</td></tr></table
    ><table><tr><td>a</td></tr></table
    ><table><tr><td>a</td></tr></table
    ><table><tr><td>a</td></tr></table
    ><table><t
…
tr><td>a</td></tr></table
    ><table><tr><td>a</td></tr></table
    ><table><tr><td>a</td></tr></table
    ><table><tr><td>a</td></tr></table
    ><table><tr><td>a</td></tr></table></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
length 300035, sha256 ee20dccb1342706e
<!doctype html><body><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr>
…
><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"tables"}}: check

```
length 187518, sha256 4cd8eda0d8c253c0
{"asserted":[["+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+tabl
…
"+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td"]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"tables"}}: visits

```
length 550035, sha256 9ea99d5f8c59e433
+html
+head
-head
+body
+table
+tbody
+tr
+td
-td
-tr
-tbody
-table
+table
+tbody
+tr
+td
-td
-tr
-tbody
-table
+table
+tbody
+tr
+td
-td
-tr
-tbody
-table
+table
+tbody
+tr
+td
-td
-tr
-tbody
-table

…
tbody
-table
+table
+tbody
+tr
+td
-td
-tr
-tbody
-table
+table
+tbody
+tr
+td
-td
-tr
-tbody
-table
+table
+tbody
+tr
+td
-td
-tr
-tbody
-table
+table
+tbody
+tr
+td
-td
-tr
-tbody
-table
-body
-html
```

## prints {"mode":"copy"}: code

```
length 425041, sha256 190922e6d00558f1
<!DOCTYPE html><html><body><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><ta
…
td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table></body></html>
```
