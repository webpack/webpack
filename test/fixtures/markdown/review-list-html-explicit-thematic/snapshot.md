## tokenizes: tokens

```
enter:list-unordered[0,172] enter:list-item[0,43] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,10] enter:data[2,10] exit:data[2,10] exit:chunk-text[2,10] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] enter:chunk-text[26,34] enter:data[26,34] exit:data[26,34] exit:chunk-text[26,34] enter:thematic-break[37,43] exit:thematic-break[37,43] exit:list-item[0,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:list-item[44,74] enter:list-item-prefix[44,45] enter:list-item-marker[44,45] exit:list-item-marker[44,45] exit:list-item-prefix[44,45] enter:chunk-text[46,50] enter:data[46,50] exit:data[46,50] exit:chunk-text[46,50] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:chunk-text[54,59] enter:data[54,59] exit:data[54,59] exit:chunk-text[54,59] enter:chunk-text[62,65] enter:data[62,65] exit:data[62,65] exit:chunk-text[62,65] enter:thematic-break[68,74] exit:thematic-break[68,74] exit:list-item[44,74] enter:line-ending-blank[74,75] exit:line-ending-blank[74,75] enter:list-item[75,104] enter:list-item-prefix[75,76] enter:list-item-marker[75,76] exit:list-item-marker[75,76] exit:list-item-prefix[75,76] enter:chunk-text[77,81] enter:data[77,81] exit:data[77,81] exit:chunk-text[77,81] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] enter:chunk-text[85,90] enter:data[85,90] exit:data[85,90] exit:chunk-text[85,90] enter:chunk-text[93,95] enter:data[93,95] exit:data[93,95] exit:chunk-text[93,95] enter:thematic-break[98,104] exit:thematic-break[98,104] exit:list-item[75,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:list-item[105,138] enter:list-item-prefix[105,106] enter:list-item-marker[105,106] exit:list-item-marker[105,106] exit:list-item-prefix[105,106] enter:chunk-text[107,116] enter:data[107,108] exit:data[107,108] enter:data[108,109] exit:data[108,109] enter:data[109,115] exit:data[109,115] enter:data[115,116] exit:data[115,116] exit:chunk-text[107,116] enter:line-ending-blank[117,118] exit:line-ending-blank[117,118] enter:chunk-text[120,123] enter:data[120,123] exit:data[120,123] exit:chunk-text[120,123] enter:chunk-text[126,129] enter:data[126,129] exit:data[126,129] exit:chunk-text[126,129] enter:thematic-break[132,138] exit:thematic-break[132,138] exit:list-item[105,138] enter:line-ending-blank[138,139] exit:line-ending-blank[138,139] enter:list-item[139,172] enter:list-item-prefix[139,140] enter:list-item-marker[139,140] exit:list-item-marker[139,140] exit:list-item-prefix[139,140] enter:chunk-text[141,150] enter:data[141,150] exit:data[141,150] exit:chunk-text[141,150] enter:line-ending-blank[151,152] exit:line-ending-blank[151,152] enter:chunk-text[154,159] enter:data[154,159] exit:data[154,159] exit:chunk-text[154,159] enter:chunk-text[162,163] enter:data[162,163] exit:data[162,163] exit:chunk-text[162,163] enter:thematic-break[166,172] exit:thematic-break[166,172] exit:list-item[139,172] exit:list-unordered[0,172] end=172
```

## parses: tree

````
Root[0,172]
  children: List[0,172] spread
    children[0]: ListItem[0,43]
      children[0]: Html[2,35] value="<script>\n```\n\n___\n</style>\n"
      children[1]: ThematicBreak[37,43]
    children[1]: ListItem[44,74]
      children[0]: Html[46,66] value="<!--\n\n* * *\n-->\n"
      children[1]: ThematicBreak[68,74]
    children[2]: ListItem[75,104]
      children[0]: Html[77,96] value="<?pi\n\n- - -\n?>\n"
      children[1]: ThematicBreak[98,104]
    children[3]: ListItem[105,138]
      children[0]: Html[107,130] value="<![CDATA[\n\n___\n]]>\n"
      children[1]: ThematicBreak[132,138]
    children[4]: ListItem[139,172]
      children[0]: Html[141,164] value="<!DOCTYPE\n\n* * *\n>\n"
      children[1]: ThematicBreak[166,172]
````

## prints {"mode":"beautify"}: code

````
- <script>
  ```
  
  ___
  </style>
  ***

- <!--
  
  * * *
  -->
  ***

- <?pi
  
  - - -
  ?>
  ***

- <![CDATA[
  
  ___
  ]]>
  ***

- <!DOCTYPE
  
  * * *
  >
  ***
````

## prints {"mode":"copy"}: code

````
- <script>
  ```

  ___
  </style>
  * * *

- <!--

  * * *
  -->
  * * *

- <?pi

  - - -
  ?>
  * * *

- <![CDATA[

  ___
  ]]>
  * * *

- <!DOCTYPE

  * * *
  >
  * * *

````
