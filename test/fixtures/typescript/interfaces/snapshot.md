## blanks: code

```
;                
           
           
 
;                                             
                     
               
                
                                     
                        
                        
                            
                    
                         
                         
 
;                 
;                             
         
          
 
;                                  
const after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[44,45] ;[338,339] ;[357,358] ;[411,412] const[447,452] name[453,458] =[459,460] num[461,462] ;[462,463] end=464
```

## parses: tree

```
Program[0,464] sourceType="module"
  body: VariableDeclaration[447,463] kind="const"
    declarations: VariableDeclarator[453,462]
      id: Identifier[453,458] name="after"
      init: Literal[461,462] value=1 raw="1"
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
const after = 1;

```
