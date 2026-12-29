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
;[0,1] ;[31,32] ;[75,76] ;[100,101] ;[146,147] ;[180,181] ;[273,274] ;[315,316] ;[349,350] ;[391,392] ;[447,448] ;[505,506] ;[533,534] ;[593,594] ;[632,633] const[682,687] name[688,693] =[694,695] num[696,697] ;[697,698] end=699
```

## parses: tree

```
Program[0,699] sourceType="module"
  body: VariableDeclaration[682,698] kind="const"
    declarations: VariableDeclarator[688,697]
      id: Identifier[688,693] name="after"
      init: Literal[696,697] value=1 raw="1"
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
;                                        
;                              
                     
 
;                         
                            
 
;                          
;               
                   
                 
  
 
;                                     
;                                                
const after = 1;

```
