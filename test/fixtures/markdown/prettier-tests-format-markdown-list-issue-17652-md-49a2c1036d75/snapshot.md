## tokenizes: tokens

```
enter:list-ordered[0,288] enter:list-item[0,130] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,65] enter:data[3,65] exit:data[3,65] exit:chunk-text[3,65] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:chunk-text[70,77] enter:data[70,73] exit:data[70,73] enter:data[73,77] exit:data[73,77] exit:chunk-text[70,77] enter:chunk-text[81,84] enter:data[81,84] exit:data[81,84] exit:chunk-text[81,84] enter:chunk-text[88,96] enter:data[88,96] exit:data[88,96] exit:chunk-text[88,96] enter:chunk-text[100,103] enter:data[100,103] exit:data[100,103] exit:chunk-text[100,103] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:list-ordered[108,130] enter:list-item[108,119] enter:list-item-prefix[108,110] enter:list-item-value[108,109] exit:list-item-value[108,109] enter:list-item-marker[109,110] exit:list-item-marker[109,110] exit:list-item-prefix[108,110] enter:chunk-text[111,118] enter:data[111,118] exit:data[111,118] exit:chunk-text[111,118] exit:list-item[108,119] enter:list-item[122,130] enter:list-item-prefix[122,124] enter:list-item-value[122,123] exit:list-item-value[122,123] enter:list-item-marker[123,124] exit:list-item-marker[123,124] exit:list-item-prefix[122,124] enter:chunk-text[125,129] enter:data[125,129] exit:data[125,129] exit:chunk-text[125,129] exit:list-item[122,130] exit:list-ordered[108,130] exit:list-item[0,130] enter:line-ending-blank[130,131] exit:line-ending-blank[130,131] enter:list-item[131,288] enter:list-item-prefix[131,133] enter:list-item-value[131,132] exit:list-item-value[131,132] enter:list-item-marker[132,133] exit:list-item-marker[132,133] exit:list-item-prefix[131,133] enter:chunk-text[134,196] enter:data[134,196] exit:data[134,196] exit:chunk-text[134,196] enter:line-ending-blank[197,198] exit:line-ending-blank[197,198] enter:list-ordered[201,223] enter:list-item[201,212] enter:list-item-prefix[201,203] enter:list-item-value[201,202] exit:list-item-value[201,202] enter:list-item-marker[202,203] exit:list-item-marker[202,203] exit:list-item-prefix[201,203] enter:chunk-text[204,211] enter:data[204,211] exit:data[204,211] exit:chunk-text[204,211] exit:list-item[201,212] enter:list-item[215,223] enter:list-item-prefix[215,217] enter:list-item-value[215,216] exit:list-item-value[215,216] enter:list-item-marker[216,217] exit:list-item-marker[216,217] exit:list-item-prefix[215,217] enter:chunk-text[218,222] enter:data[218,222] exit:data[218,222] exit:chunk-text[218,222] exit:list-item[215,223] exit:list-ordered[201,223] enter:line-ending-blank[223,224] exit:line-ending-blank[223,224] enter:line-ending-blank[224,225] exit:line-ending-blank[224,225] enter:chunk-text[228,235] enter:data[228,231] exit:data[228,231] enter:data[231,235] exit:data[231,235] exit:chunk-text[228,235] enter:chunk-text[239,242] enter:data[239,242] exit:data[239,242] exit:chunk-text[239,242] enter:chunk-text[246,254] enter:data[246,254] exit:data[246,254] exit:chunk-text[246,254] enter:chunk-text[258,261] enter:data[258,261] exit:data[258,261] exit:chunk-text[258,261] enter:line-ending-blank[262,263] exit:line-ending-blank[262,263] enter:list-ordered[266,288] enter:list-item[266,277] enter:list-item-prefix[266,268] enter:list-item-value[266,267] exit:list-item-value[266,267] enter:list-item-marker[267,268] exit:list-item-marker[267,268] exit:list-item-prefix[266,268] enter:chunk-text[269,276] enter:data[269,276] exit:data[269,276] exit:chunk-text[269,276] exit:list-item[266,277] enter:list-item[280,288] enter:list-item-prefix[280,282] enter:list-item-value[280,281] exit:list-item-value[280,281] enter:list-item-marker[281,282] exit:list-item-marker[281,282] exit:list-item-prefix[280,282] enter:chunk-text[283,287] enter:data[283,287] exit:data[283,287] exit:chunk-text[283,287] exit:list-item[280,288] exit:list-ordered[266,288] exit:list-item[131,288] exit:list-ordered[0,288] end=288
```

## parses: tree

```
Root[0,288]
  children: List[0,288] value=1 ordered spread
    children[0]: ListItem[0,130] spread
      children[0]: Paragraph[3,66]
        children: Text[3,65] value="Some text, and code block below, with newline after code block"
      children[1]: Code[70,104] name="yaml" value="---\nfoo: bar\n" lang[73,77]
      children[2]: List[108,130] value=1 ordered
        children[0]: ListItem[108,119]
          children: Paragraph[111,119]
            children: Text[111,118] value="Another"
        children[1]: ListItem[122,130]
          children: Paragraph[125,130]
            children: Text[125,129] value="List"
    children[1]: ListItem[131,288] spread
      children[0]: Paragraph[134,197]
        children: Text[134,196] value="Some text, and code block below, with newline after code block"
      children[1]: List[201,223] value=1 ordered
        children[0]: ListItem[201,212]
          children: Paragraph[204,212]
            children: Text[204,211] value="Another"
        children[1]: ListItem[215,223]
          children: Paragraph[218,223]
            children: Text[218,222] value="List"
      children[2]: Code[228,262] name="yaml" value="---\nfoo: bar\n" lang[231,235]
      children[3]: List[266,288] value=1 ordered
        children[0]: ListItem[266,277]
          children: Paragraph[269,277]
            children: Text[269,276] value="Another"
        children[1]: ListItem[280,288]
          children: Paragraph[283,288]
            children: Text[283,287] value="List"
```

## prints {"mode":"beautify"}: code

````
1. Some text, and code block below, with newline after code block
   
   ```yaml
   ---
   foo: bar
   ```
   
   1. Another
   2. List

2. Some text, and code block below, with newline after code block
   
   1. Another
   2. List
   
   ```yaml
   ---
   foo: bar
   ```
   
   1. Another
   2. List
````

## prints {"mode":"copy"}: code

````
1. Some text, and code block below, with newline after code block

   ```yaml
   ---
   foo: bar
   ```

   1. Another
   2. List

1. Some text, and code block below, with newline after code block

   1. Another
   2. List


   ```yaml
   ---
   foo: bar
   ```

   1. Another
   2. List

````
