## tokenizes: tokens

```
length 3320274, sha256 462db81cc72db0ff
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,34|28,33] open[34,38|35,37] open[38,42|39,41] text[42,43] close[43,48|45,47] close[48,53|50,52] close[53,61|55,60] open[61,6
…
510008,510009] close[510009,510014|510011,510013] close[510014,510019|510016,510018] close[510019,510027|510021,510026] close[510027,510034|510029,510033] close[510034,510041|510036,510040] end=510041
```

## parses: tree

```
length 8466680, sha256 e80dc043ffda8076
Document[0,510041]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,510041] name="html" name[16,20] content[21,510034] startTag[15,21] endTag[510034,510041]
    childNodes[0]: El
…
           childNodes: Element[510004,510014] name="td" name[510005,510007] content[510008,510009] startTag[510004,510008] endTag[510009,510014]
              childNodes: Text[510008,510009] value="a"
```

## prints {"mode":"beautify"}: code

```
length 585048, sha256 cf423247c1cad693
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
length 360035, sha256 447cc9f6aa235a07
<!doctype html><body><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr>
…
><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table><table><tr><td>a</table></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"tables"}}: check

```
length 225018, sha256 43e0c65b914f05e1
{"asserted":[["+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+table","+tabl
…
"+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td","+td"]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"tables"}}: visits

```
length 660035, sha256 cf0d91d6d198cf60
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
length 510041, sha256 a7d65e4f3241d167
<!DOCTYPE html><html><body><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><ta
…
td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table><table><tr><td>a</td></tr></table></body></html>
```
