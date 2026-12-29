## blanks: code

```
;                
                         
                    
                   
                     
  
 
;                       
;                               
                          
 
const after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[112,113] ;[137,138] const[199,204] name[205,210] =[211,212] num[213,214] ;[214,215] end=216
```

## parses: tree

```
Program[0,216] sourceType="module"
  body: VariableDeclaration[199,215] kind="const"
    declarations: VariableDeclarator[205,214]
      id: Identifier[205,210] name="after"
      init: Literal[213,214] value=1 raw="1"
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
                          
 
const after = 1;

```
