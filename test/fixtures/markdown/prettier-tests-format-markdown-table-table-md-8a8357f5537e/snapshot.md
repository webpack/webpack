## tokenizes: tokens

```
enter:list-unordered[0,362] enter:list-item[0,290] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:chunk-text[15,57] enter:data[15,57] exit:data[15,57] exit:chunk-text[15,57] enter:chunk-text[60,124] enter:data[60,124] exit:data[60,124] exit:chunk-text[60,124] enter:chunk-text[127,183] enter:data[127,183] exit:data[127,183] exit:chunk-text[127,183] enter:chunk-text[186,223] enter:data[186,223] exit:data[186,223] exit:chunk-text[186,223] enter:chunk-text[226,289] enter:data[226,289] exit:data[226,289] exit:chunk-text[226,289] exit:list-item[0,290] enter:list-item[290,362] enter:list-item-prefix[290,291] enter:list-item-marker[290,291] exit:list-item-marker[290,291] exit:list-item-prefix[290,291] enter:chunk-text[292,301] enter:data[292,301] exit:data[292,301] exit:chunk-text[292,301] enter:line-ending-blank[302,303] exit:line-ending-blank[302,303] enter:chunk-text[305,315] enter:data[305,315] exit:data[305,315] exit:chunk-text[305,315] enter:chunk-text[318,325] enter:data[318,325] exit:data[318,325] exit:chunk-text[318,325] enter:chunk-text[328,337] enter:data[328,337] exit:data[328,337] exit:chunk-text[328,337] enter:chunk-text[340,349] enter:data[340,349] exit:data[340,349] exit:chunk-text[340,349] enter:chunk-text[352,361] enter:data[352,361] exit:data[352,361] exit:chunk-text[352,361] exit:list-item[290,362] exit:list-unordered[0,362] enter:line-ending-blank[362,363] exit:line-ending-blank[362,363] enter:paragraph[363,424] enter:chunk-text[363,423] enter:data[363,412] exit:data[363,412] enter:data[412,414] exit:data[412,414] enter:data[414,423] exit:data[414,423] exit:chunk-text[363,423] exit:paragraph[363,424] end=424
```

## parses: tree

```
Root[0,424]
  children[0]: List[0,362]
    children[0]: ListItem[0,290] spread
      children[0]: Paragraph[2,12]
        children: Text[2,11] value="min-table"
      children[1]: Paragraph[15,290]
        children: Text[15,289] value="| Age | Time | Food | Gold | Requirement |\n| ------------ | ----- | ---- | ---- | ----------------------- |\n| Feudal Age | 02:10 | 500 | 0 | Dark Age building x 2 |\n| Castle Age | 02:40 | 800 | 200 |- |\n| Imperial Age | 03:30 | 1000 | 800 | Castle Age building x 2 |"
    children[1]: ListItem[290,362] spread
      children[0]: Paragraph[292,302]
        children: Text[292,301] value="big-table"
      children[1]: Paragraph[305,362]
        children: Text[305,361] value="|学号|姓名|分数|\n|-|-|-|\n|小明|男|75|\n|小红|女|79|\n|小陆|男|92|"
  children[1]: Paragraph[363,424]
    children[0]: Text[363,412] value="| col1 | col2 | col3 |\n|---|--|--|\n| long text | "
    children[1]: Text[412,414] value="``"
    children[2]: Text[414,423] value=" | text |"
```

## prints {"mode":"beautify"}: code

```
- min-table
  
  \| Age \| Time \| Food \| Gold \| Requirement \|
  \| \-\-\-\-\-\-\-\-\-\-\-\- \| \-\-\-\-\- \| \-\-\-\- \| \-\-\-\- \| \-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\-\- \|
  \| Feudal Age \| 02\:10 \| 500 \| 0 \| Dark Age building x 2 \|
  \| Castle Age \| 02\:40 \| 800 \| 200 \|\- \|
  \| Imperial Age \| 03\:30 \| 1000 \| 800 \| Castle Age building x 2 \|
- big-table
  
  \|学号\|姓名\|分数\|
  \|\-\|\-\|\-\|
  \|小明\|男\|75\|
  \|小红\|女\|79\|
  \|小陆\|男\|92\|

| col1 | col2 | col3 |
|---|--|--|
| long text | `` | text |
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
- min-table
  
  | Age | Time | Food | Gold | Requirement |
  | --- | --- | --- | --- | --- |
  | Feudal Age | 02\:10 | 500 | 0 | Dark Age building x 2 |
  | Castle Age | 02\:40 | 800 | 200 | \- |
  | Imperial Age | 03\:30 | 1000 | 800 | Castle Age building x 2 |
- big-table
  
  | 学号 | 姓名 | 分数 |
  | --- | --- | --- |
  | 小明 | 男 | 75 |
  | 小红 | 女 | 79 |
  | 小陆 | 男 | 92 |

| col1 | col2 | col3 |
| --- | --- | --- |
| long text | \`\` | text |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
- min-table
  
  | Age | Time | Food | Gold | Requirement |
  | --- | --- | --- | --- | --- |
  | Feudal Age | 02\:10 | 500 | 0 | Dark Age building x 2 |
  | Castle Age | 02\:40 | 800 | 200 | \- |
  | Imperial Age | 03\:30 | 1000 | 800 | Castle Age building x 2 |
- big-table
  
  | 学号 | 姓名 | 分数 |
  | --- | --- | --- |
  | 小明 | 男 | 75 |
  | 小红 | 女 | 79 |
  | 小陆 | 男 | 92 |

| col1 | col2 | col3 |
| --- | --- | --- |
| long text | \`\` | text |
```
