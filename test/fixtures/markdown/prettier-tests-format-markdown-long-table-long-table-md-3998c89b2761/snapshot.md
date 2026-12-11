## tokenizes: tokens

```
enter:paragraph[0,1254] enter:chunk-text[0,1254] enter:data[0,209] exit:data[0,209] enter:character-escape[209,211] exit:character-escape[209,211] enter:data[211,373] exit:data[211,373] enter:character-escape[373,375] exit:character-escape[373,375] enter:data[375,437] exit:data[375,437] enter:code-text[437,449] enter:code-text-sequence[437,438] exit:code-text-sequence[437,438] enter:code-text-data[438,448] exit:code-text-data[438,448] enter:code-text-sequence[448,449] exit:code-text-sequence[448,449] exit:code-text[437,449] enter:data[449,513] exit:data[449,513] enter:code-text[513,523] enter:code-text-sequence[513,514] exit:code-text-sequence[513,514] enter:code-text-data[514,522] exit:code-text-data[514,522] enter:code-text-sequence[522,523] exit:code-text-sequence[522,523] exit:code-text[513,523] enter:data[523,629] exit:data[523,629] enter:character-escape[629,631] exit:character-escape[629,631] enter:data[631,657] exit:data[631,657] enter:code-text[657,662] enter:code-text-sequence[657,658] exit:code-text-sequence[657,658] enter:code-text-data[658,661] exit:code-text-data[658,661] enter:code-text-sequence[661,662] exit:code-text-sequence[661,662] exit:code-text[657,662] enter:data[662,761] exit:data[662,761] enter:character-escape[761,763] exit:character-escape[761,763] enter:link[763,815] enter:label-link[763,771] enter:label-marker[763,764] exit:label-marker[763,764] enter:label-text[764,770] enter:chunk-text[764,770] enter:data[764,770] exit:data[764,770] exit:chunk-text[764,770] exit:label-text[764,770] enter:label-marker[770,771] exit:label-marker[770,771] exit:label-link[763,771] enter:resource[771,815] enter:resource-destination[772,814] exit:resource-destination[772,814] exit:resource[771,815] exit:link[763,815] enter:data[815,817] exit:data[815,817] enter:link[817,877] enter:label-link[817,823] enter:label-marker[817,818] exit:label-marker[817,818] enter:label-text[818,822] enter:chunk-text[818,822] enter:data[818,822] exit:data[818,822] exit:chunk-text[818,822] exit:label-text[818,822] enter:label-marker[822,823] exit:label-marker[822,823] exit:label-link[817,823] enter:resource[823,877] enter:resource-destination[824,876] exit:resource-destination[824,876] exit:resource[823,877] exit:link[817,877] enter:data[877,936] exit:data[877,936] enter:character-escape[936,938] exit:character-escape[936,938] enter:data[938,1061] exit:data[938,1061] enter:link[1061,1112] enter:label-link[1061,1069] enter:label-marker[1061,1062] exit:label-marker[1061,1062] enter:label-text[1062,1068] enter:chunk-text[1062,1068] enter:data[1062,1068] exit:data[1062,1068] exit:chunk-text[1062,1068] exit:label-text[1062,1068] enter:label-marker[1068,1069] exit:label-marker[1068,1069] exit:label-link[1061,1069] enter:resource[1069,1112] enter:resource-destination[1070,1111] exit:resource-destination[1070,1111] exit:resource[1069,1112] exit:link[1061,1112] enter:data[1112,1155] exit:data[1112,1155] enter:character-escape[1155,1157] exit:character-escape[1155,1157] enter:data[1157,1254] exit:data[1157,1254] exit:chunk-text[0,1254] exit:paragraph[0,1254] end=1254
```

## parses: tree

```
Root[0,1254]
  children: Paragraph[0,1254]
    children[0]: Text[0,209] value="| Property | Description | Type | Default |\n| -------- | ----------- | ---- | ------- |\n| bordered | Toggles rendering of the border around the list | boolean | false |\n| footer | List footer renderer | string"
    children[1]: Text[209,211] value="|"
    children[2]: Text[211,373] value="ReactNode | - |\n| grid | The grid type of list. You can set grid to something like {gutter: 16, column: 4} | object | - |\n| header | List header renderer | string"
    children[3]: Text[373,375] value="|"
    children[4]: Text[375,437] value="ReactNode | - |\n| itemLayout | The layout of list, default is "
    children[5]: InlineCode[437,449] value="horizontal"
    children[6]: Text[449,513] value=", If a vertical list is desired, set the itemLayout property to "
    children[7]: InlineCode[513,523] value="vertical"
    children[8]: Text[523,629] value=" | string | - |\n| rowKey | Item's unique key, could be a string or function that returns a string | string"
    children[9]: Text[629,631] value="|"
    children[10]: Text[631,657] value="Function(record):string | "
    children[11]: InlineCode[657,662] value="key"
    children[12]: Text[662,761] value=" |\n| loading | Shows a loading indicator while the contents of the list are being fetched | boolean"
    children[13]: Text[761,763] value="|"
    children[14]: Link[763,815] url[772,814]
      children: Text[764,770] value="object"
    children[15]: Text[815,817] value=" ("
    children[16]: Link[817,877] url[824,876]
      children: Text[818,822] value="more"
    children[17]: Text[877,936] value=") | false |\n| loadMore | Shows a load more content | string"
    children[18]: Text[936,938] value="|"
    children[19]: Text[938,1028] value="ReactNode | - |\n| locale | i18n text including empty text | object | emptyText: 'No Data' "
    children[20]: Html[1028,1032] value="<br>"
    children[21]: Text[1032,1061] value=" |\n| pagination | Pagination "
    children[22]: Link[1061,1112] url[1070,1111]
      children: Text[1062,1068] value="config"
    children[23]: Text[1112,1155] value=", hide it by setting it to false | boolean "
    children[24]: Text[1155,1157] value="|"
    children[25]: Text[1157,1254] value=" object | false |\n| split | Toggles rendering of the split under the list item | boolean | true |"
```

## prints {"mode":"beautify"}: code

```
| Property | Description | Type | Default |
| -------- | ----------- | ---- | ------- |
| bordered | Toggles rendering of the border around the list | boolean | false |
| footer | List footer renderer | string\|ReactNode | - |
| grid | The grid type of list. You can set grid to something like {gutter: 16, column: 4} | object | - |
| header | List header renderer | string\|ReactNode | - |
| itemLayout | The layout of list, default is `horizontal`, If a vertical list is desired, set the itemLayout property to `vertical` | string | - |
| rowKey | Item's unique key, could be a string or function that returns a string | string\|Function(record):string | `key` |
| loading | Shows a loading indicator while the contents of the list are being fetched | boolean\|[object](https://ant.design/components/spin-cn/#API) ([more](https://github.com/ant-design/ant-design/issues/8659)) | false |
| loadMore | Shows a load more content | string\|ReactNode | - |
| locale | i18n text including empty text | object | emptyText: 'No Data' <br> |
| pagination | Pagination [config](https://ant.design/components/pagination/), hide it by setting it to false | boolean \| object | false |
| split | Toggles rendering of the split under the list item | boolean | true |
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
| Property | Description | Type | Default |
| --- | --- | --- | --- |
| bordered | Toggles rendering of the border around the list | boolean | false |
| footer | List footer renderer | string\|ReactNode | \- |
| grid | The grid type of list\. You can set grid to something like \{gutter\: 16\, column\: 4\} | object | \- |
| header | List header renderer | string\|ReactNode | \- |
| itemLayout | The layout of list\, default is \`horizontal\`\, If a vertical list is desired\, set the itemLayout property to \`vertical\` | string | \- |
| rowKey | Item\'s unique key\, could be a string or function that returns a string | string\|Function\(record\)\:string | \`key\` |
| loading | Shows a loading indicator while the contents of the list are being fetched | boolean\|\[object\]\(https\:\/\/ant\.design\/components\/spin\-cn\/\#API\) \(\[more\]\(https\:\/\/github\.com\/ant\-design\/ant\-design\/issues\/8659\)\) | false |
| loadMore | Shows a load more content | string\|ReactNode | \- |
| locale | i18n text including empty text | object | emptyText\: \'No Data\' \<br\> |
| pagination | Pagination \[config\]\(https\:\/\/ant\.design\/components\/pagination\/\)\, hide it by setting it to false | boolean \| object | false |
| split | Toggles rendering of the split under the list item | boolean | true |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
| Property | Description | Type | Default |
| --- | --- | --- | --- |
| bordered | Toggles rendering of the border around the list | boolean | false |
| footer | List footer renderer | string\|ReactNode | \- |
| grid | The grid type of list\. You can set grid to something like \{gutter\: 16\, column\: 4\} | object | \- |
| header | List header renderer | string\|ReactNode | \- |
| itemLayout | The layout of list\, default is \`horizontal\`\, If a vertical list is desired\, set the itemLayout property to \`vertical\` | string | \- |
| rowKey | Item\'s unique key\, could be a string or function that returns a string | string\|Function\(record\)\:string | \`key\` |
| loading | Shows a loading indicator while the contents of the list are being fetched | boolean\|\[object\]\(https\:\/\/ant\.design\/components\/spin\-cn\/\#API\) \(\[more\]\(https\:\/\/github\.com\/ant\-design\/ant\-design\/issues\/8659\)\) | false |
| loadMore | Shows a load more content | string\|ReactNode | \- |
| locale | i18n text including empty text | object | emptyText\: \'No Data\' \<br\> |
| pagination | Pagination \[config\]\(https\:\/\/ant\.design\/components\/pagination\/\)\, hide it by setting it to false | boolean \| object | false |
| split | Toggles rendering of the split under the list item | boolean | true |
```
