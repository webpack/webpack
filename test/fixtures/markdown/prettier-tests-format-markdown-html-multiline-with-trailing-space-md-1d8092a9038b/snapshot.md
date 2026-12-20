## tokenizes: tokens

```
enter:list-ordered[0,580] enter:list-item[0,580] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[4,212] enter:data[4,212] exit:data[4,212] exit:chunk-text[4,212] enter:line-ending-blank[213,214] exit:line-ending-blank[213,214] enter:chunk-text[218,253] enter:data[218,253] exit:data[218,253] exit:chunk-text[218,253] enter:chunk-text[258,262] enter:data[258,262] exit:data[258,262] exit:chunk-text[258,262] enter:chunk-text[267,280] enter:data[267,280] exit:data[267,280] exit:chunk-text[267,280] enter:chunk-text[285,299] enter:data[285,299] exit:data[285,299] exit:chunk-text[285,299] enter:chunk-text[304,309] enter:data[304,309] exit:data[304,309] exit:chunk-text[304,309] enter:chunk-text[314,321] enter:data[314,321] exit:data[314,321] exit:chunk-text[314,321] enter:chunk-text[326,334] enter:data[326,334] exit:data[326,334] exit:chunk-text[326,334] enter:chunk-text[339,358] enter:data[339,358] exit:data[339,358] exit:chunk-text[339,358] enter:chunk-text[363,378] enter:data[363,378] exit:data[363,378] exit:chunk-text[363,378] enter:chunk-text[383,392] enter:data[383,392] exit:data[383,392] exit:chunk-text[383,392] enter:chunk-text[397,407] enter:data[397,407] exit:data[397,407] exit:chunk-text[397,407] enter:chunk-text[412,433] enter:data[412,433] exit:data[412,433] exit:chunk-text[412,433] enter:chunk-text[438,455] enter:data[438,455] exit:data[438,455] exit:chunk-text[438,455] enter:chunk-text[460,471] enter:data[460,471] exit:data[460,471] exit:chunk-text[460,471] enter:chunk-text[476,486] enter:data[476,486] exit:data[476,486] exit:chunk-text[476,486] enter:chunk-text[491,515] enter:data[491,515] exit:data[491,515] exit:chunk-text[491,515] enter:chunk-text[520,539] enter:data[520,539] exit:data[520,539] exit:chunk-text[520,539] enter:chunk-text[544,553] enter:data[544,553] exit:data[544,553] exit:chunk-text[544,553] enter:chunk-text[558,566] enter:data[558,566] exit:data[558,566] exit:chunk-text[558,566] enter:chunk-text[571,579] enter:data[571,579] exit:data[571,579] exit:chunk-text[571,579] exit:list-item[0,580] exit:list-ordered[0,580] end=580
```

## parses: tree

```
Root[0,580]
  children: List[0,580] value=1 ordered
    children: ListItem[0,580] spread
      children[0]: Paragraph[4,213]
        children: Text[4,211] value="Some test text, the goal is to have the html table below nested within this number. When formating on save Prettier will continue to add an indent each time pushing the table further and further out of sync."
      children[1]: Html[218,580] value="<table class=\"table table-striped\">\n<tr>\n<th>Test</th>\n<th>Table</th>\n</tr>\n<tbody>\n    <tr>\n    <td>will</td>  \n    <td>be</td>\n    </tr>\n    <tr>  \n    <td>pushed</td>  \n    <td>When</td>\n    </tr>  \n    <tr>  \n    <td>Format on</td>  \n    <td>Save</td>  \n    </tr>\n</tbody>\n</table>\n"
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
