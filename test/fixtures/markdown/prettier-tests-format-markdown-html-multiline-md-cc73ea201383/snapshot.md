## tokenizes: tokens

```
enter:list-ordered[0,566] enter:list-item[0,566] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[4,212] enter:data[4,212] exit:data[4,212] exit:chunk-text[4,212] enter:line-ending-blank[213,214] exit:line-ending-blank[213,214] enter:chunk-text[218,253] enter:data[218,253] exit:data[218,253] exit:chunk-text[218,253] enter:chunk-text[258,262] enter:data[258,262] exit:data[258,262] exit:chunk-text[258,262] enter:chunk-text[267,280] enter:data[267,280] exit:data[267,280] exit:chunk-text[267,280] enter:chunk-text[285,299] enter:data[285,299] exit:data[285,299] exit:chunk-text[285,299] enter:chunk-text[304,309] enter:data[304,309] exit:data[304,309] exit:chunk-text[304,309] enter:chunk-text[314,321] enter:data[314,321] exit:data[314,321] exit:chunk-text[314,321] enter:chunk-text[326,334] enter:data[326,334] exit:data[326,334] exit:chunk-text[326,334] enter:chunk-text[339,356] enter:data[339,356] exit:data[339,356] exit:chunk-text[339,356] enter:chunk-text[361,376] enter:data[361,376] exit:data[361,376] exit:chunk-text[361,376] enter:chunk-text[381,390] enter:data[381,390] exit:data[381,390] exit:chunk-text[381,390] enter:chunk-text[395,403] enter:data[395,403] exit:data[395,403] exit:chunk-text[395,403] enter:chunk-text[408,427] enter:data[408,427] exit:data[408,427] exit:chunk-text[408,427] enter:chunk-text[432,449] enter:data[432,449] exit:data[432,449] exit:chunk-text[432,449] enter:chunk-text[454,463] enter:data[454,463] exit:data[454,463] exit:chunk-text[454,463] enter:chunk-text[468,476] enter:data[468,476] exit:data[468,476] exit:chunk-text[468,476] enter:chunk-text[481,503] enter:data[481,503] exit:data[481,503] exit:chunk-text[481,503] enter:chunk-text[508,525] enter:data[508,525] exit:data[508,525] exit:chunk-text[508,525] enter:chunk-text[530,539] enter:data[530,539] exit:data[530,539] exit:chunk-text[530,539] enter:chunk-text[544,552] enter:data[544,552] exit:data[544,552] exit:chunk-text[544,552] enter:chunk-text[557,565] enter:data[557,565] exit:data[557,565] exit:chunk-text[557,565] exit:list-item[0,566] exit:list-ordered[0,566] end=566
```

## parses: tree

```
Root[0,566]
  children: List[0,566] value=1 ordered
    children: ListItem[0,566] spread
      children[0]: Paragraph[4,213]
        children: Text[4,211] value="Some test text, the goal is to have the html table below nested within this number. When formating on save Prettier will continue to add an indent each time pushing the table further and further out of sync."
      children[1]: Html[218,566] value="<table class=\"table table-striped\">\n<tr>\n<th>Test</th>\n<th>Table</th>\n</tr>\n<tbody>\n    <tr>\n    <td>will</td>\n    <td>be</td>\n    </tr>\n    <tr>\n    <td>pushed</td>\n    <td>When</td>\n    </tr>\n    <tr>\n    <td>Format on</td>\n    <td>Save</td>\n    </tr>\n</tbody>\n</table>\n"
```

## prints {"mode":"beautify"}: code

```
1. Some test text, the goal is to have the html table below nested within this number. When formating on save Prettier will continue to add an indent each time pushing the table further and further out of sync.
   
   <table class="table table-striped">
   <tr>
   <th>Test</th>
   <th>Table</th>
   </tr>
   <tbody>
       <tr>
       <td>will</td>
       <td>be</td>
       </tr>
       <tr>
       <td>pushed</td>
       <td>When</td>
       </tr>
       <tr>
       <td>Format on</td>
       <td>Save</td>
       </tr>
   </tbody>
   </table>

```

## prints {"mode":"copy"}: code

```
1.  Some test text, the goal is to have the html table below nested within this number. When formating on save Prettier will continue to add an indent each time pushing the table further and further out of sync. 

    <table class="table table-striped">
    <tr>
    <th>Test</th>
    <th>Table</th>
    </tr>
    <tbody>
        <tr>
        <td>will</td>
        <td>be</td>
        </tr>
        <tr>
        <td>pushed</td>
        <td>When</td>
        </tr>
        <tr>
        <td>Format on</td>
        <td>Save</td>
        </tr>
    </tbody>
    </table>

```
