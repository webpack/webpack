## tokenizes: tokens

```
enter:list-unordered[0,125] enter:list-item[0,24] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,15] enter:data[2,15] exit:data[2,15] exit:chunk-text[2,15] enter:thematic-break[18,24] exit:thematic-break[18,24] exit:list-item[0,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:list-item[25,53] enter:list-item-prefix[25,26] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[25,26] enter:chunk-text[27,44] enter:data[27,44] exit:data[27,44] exit:chunk-text[27,44] enter:thematic-break[47,53] exit:thematic-break[47,53] exit:list-item[25,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:list-item[54,73] enter:list-item-prefix[54,55] enter:list-item-marker[54,55] exit:list-item-marker[54,55] exit:list-item-prefix[54,55] enter:chunk-text[56,64] enter:data[56,64] exit:data[56,64] exit:chunk-text[56,64] enter:thematic-break[67,73] exit:thematic-break[67,73] exit:list-item[54,73] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:list-item[74,98] enter:list-item-prefix[74,75] enter:list-item-marker[74,75] exit:list-item-marker[74,75] exit:list-item-prefix[74,75] enter:chunk-text[76,89] enter:data[76,77] exit:data[76,77] enter:data[77,78] exit:data[77,78] enter:data[78,84] exit:data[78,84] enter:data[84,89] exit:data[84,89] exit:chunk-text[76,89] enter:thematic-break[92,98] exit:thematic-break[92,98] exit:list-item[74,98] enter:line-ending-blank[98,99] exit:line-ending-blank[98,99] enter:list-item[99,125] enter:list-item-prefix[99,100] enter:list-item-marker[99,100] exit:list-item-marker[99,100] exit:list-item-prefix[99,100] enter:chunk-text[101,116] enter:data[101,116] exit:data[101,116] exit:chunk-text[101,116] enter:thematic-break[119,125] exit:thematic-break[119,125] exit:list-item[99,125] exit:list-unordered[0,125] end=125
```

## parses: tree

```
Root[0,125]
  children: List[0,125] spread
    children[0]: ListItem[0,24]
      children[0]: Html[2,16] value="<!-- done -->\n"
      children[1]: ThematicBreak[18,24]
    children[1]: ListItem[25,53]
      children[0]: Html[27,45] value="<script></script>\n"
      children[1]: ThematicBreak[47,53]
    children[2]: ListItem[54,73]
      children[0]: Html[56,65] value="<?done?>\n"
      children[1]: ThematicBreak[67,73]
    children[3]: ListItem[74,98]
      children[0]: Html[76,90] value="<![CDATA[x]]>\n"
      children[1]: ThematicBreak[92,98]
    children[4]: ListItem[99,125]
      children[0]: Html[101,117] value="<!DOCTYPE html>\n"
      children[1]: ThematicBreak[119,125]
```

## prints {"mode":"beautify"}: code

```
- <!-- done -->
  ***

- <script></script>
  ***

- <?done?>
  ***

- <![CDATA[x]]>
  ***

- <!DOCTYPE html>
  ***
```

## prints {"mode":"copy"}: code

```
- <!-- done -->
  * * *

- <script></script>
  * * *

- <?done?>
  * * *

- <![CDATA[x]]>
  * * *

- <!DOCTYPE html>
  * * *

```
