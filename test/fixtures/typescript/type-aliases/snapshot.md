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
;                                                                                   
;                               
;                           
;                                            
let after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[20,21] ;[59,60] ;[122,123] ;[180,181] ;[223,224] ;[304,305] ;[333,334] ;[381,382] ;[418,419] ;[458,459] ;[493,494] ;[582,583] ;[634,635] ;[720,721] ;[774,775] ;[859,860] ;[892,893] ;[921,922] name[967,970] name[971,976] =[977,978] num[979,980] ;[980,981] end=982
```

## parses: tree

```
Program[0,982] sourceType="module"
  body: VariableDeclaration[967,981] kind="let"
    declarations: VariableDeclarator[971,980]
      id: Identifier[971,976] name="after"
      init: Literal[979,980] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let after = 1;
```

## prints {"mode":"minify"}: code

```
let after=1;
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
;                                                                                   
;                               
;                           
;                                            
let after = 1;

```
