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
        children[0]: Text[15,57] value="| Age | Time | Food | Gold | Requirement |"
        children[1]: Text[57,58] value="\n"
        children[2]: Text[60,124] value="| ------------ | ----- | ---- | ---- | ----------------------- |"
        children[3]: Text[124,125] value="\n"
        children[4]: Text[127,183] value="| Feudal Age | 02:10 | 500 | 0 | Dark Age building x 2 |"
        children[5]: Text[183,184] value="\n"
        children[6]: Text[186,223] value="| Castle Age | 02:40 | 800 | 200 |- |"
        children[7]: Text[223,224] value="\n"
        children[8]: Text[226,289] value="| Imperial Age | 03:30 | 1000 | 800 | Castle Age building x 2 |"
    children[1]: ListItem[290,362] spread
      children[0]: Paragraph[292,302]
        children: Text[292,301] value="big-table"
      children[1]: Paragraph[305,362]
        children[0]: Text[305,315] value="|学号|姓名|分数|"
        children[1]: Text[315,316] value="\n"
        children[2]: Text[318,325] value="|-|-|-|"
        children[3]: Text[325,326] value="\n"
        children[4]: Text[328,337] value="|小明|男|75|"
        children[5]: Text[337,338] value="\n"
        children[6]: Text[340,349] value="|小红|女|79|"
        children[7]: Text[349,350] value="\n"
        children[8]: Text[352,361] value="|小陆|男|92|"
  children[1]: Paragraph[363,424]
    children[0]: Text[363,385] value="| col1 | col2 | col3 |"
    children[1]: Text[385,386] value="\n"
    children[2]: Text[386,397] value="|---|--|--|"
    children[3]: Text[397,398] value="\n"
    children[4]: Text[398,412] value="| long text | "
    children[5]: Text[412,414] value="``"
    children[6]: Text[414,423] value=" | text |"
```

## prints {"mode":"beautify"}: code

```
- min-table
  
  | Age | Time | Food | Gold | Requirement |
  | ------------ | ----- | ---- | ---- | ----------------------- |
  | Feudal Age | 02:10 | 500 | 0 | Dark Age building x 2 |
  | Castle Age | 02:40 | 800 | 200 |- |
  | Imperial Age | 03:30 | 1000 | 800 | Castle Age building x 2 |
- big-table
  
  |学号|姓名|分数|
  |-|-|-|
  |小明|男|75|
  |小红|女|79|
  |小陆|男|92|

| col1 | col2 | col3 |
|---|--|--|
| long text | `` | text |
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
- min-table
  
  | Age | Time | Food | Gold | Requirement |
  | --- | --- | --- | --- | --- |
  | Feudal Age | 02:10 | 500 | 0 | Dark Age building x 2 |
  | Castle Age | 02:40 | 800 | 200 | \- |
  | Imperial Age | 03:30 | 1000 | 800 | Castle Age building x 2 |
- big-table
  
  | 学号 | 姓名 | 分数 |
  | --- | --- | --- |
  | 小明 | 男 | 75 |
  | 小红 | 女 | 79 |
  | 小陆 | 男 | 92 |

| col1 | col2 | col3 |
| --- | --- | --- |
| long text | `` | text |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
- min-table
  
  | Age | Time | Food | Gold | Requirement |
  | --- | --- | --- | --- | --- |
  | Feudal Age | 02:10 | 500 | 0 | Dark Age building x 2 |
  | Castle Age | 02:40 | 800 | 200 | \- |
  | Imperial Age | 03:30 | 1000 | 800 | Castle Age building x 2 |
- big-table
  
  | 学号 | 姓名 | 分数 |
  | --- | --- | --- |
  | 小明 | 男 | 75 |
  | 小红 | 女 | 79 |
  | 小陆 | 男 | 92 |

| col1 | col2 | col3 |
| --- | --- | --- |
| long text | `` | text |
```

## prints {"mode":"copy"}: code

```
- min-table

  | Age | Time | Food | Gold | Requirement |
  | ------------ | ----- | ---- | ---- | ----------------------- |
  | Feudal Age | 02:10 | 500 | 0 | Dark Age building x 2 |
  | Castle Age | 02:40 | 800 | 200 |- |
  | Imperial Age | 03:30 | 1000 | 800 | Castle Age building x 2 |
- big-table

  |学号|姓名|分数|
  |-|-|-|
  |小明|男|75|
  |小红|女|79|
  |小陆|男|92|

| col1 | col2 | col3 |
|---|--|--|
| long text | `` | text |

```
