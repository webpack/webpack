## blanks: code

```
;                                          
;                             
;                                               
;                                                
;                           
;                                  
;                                                                       
;                                              
const after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[44,45] ;[75,76] ;[124,125] ;[174,175] ;[203,204] ;[239,240] ;[312,313] const[360,365] name[366,371] =[372,373] num[374,375] ;[375,376] end=377
```

## parses: tree

```
Program[0,377] sourceType="module"
  body: VariableDeclaration[360,376] kind="const"
    declarations: VariableDeclarator[366,375]
      id: Identifier[366,371] name="after"
      init: Literal[374,375] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const after = 1;
```

## prints {"mode":"minify"}: code

```
const after=1;
```

## prints {"mode":"copy"}: code

```
;                                          
;                             
;                                               
;                                                
;                           
;                                  
;                                                                       
;                                              
const after = 1;

```
