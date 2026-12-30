## blanks: code

```
;                
          
         
              
              
                   
          
  
 
const after = 1;

```

## writes TypeScript's nodes: errors

```
error[37,38]:unexpected-token
```

## tokenizes: tokens

```
;[0,1] const[105,110] name[111,116] =[117,118] num[119,120] ;[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body: VariableDeclaration[105,121] kind="const"
    declarations: VariableDeclarator[111,120]
      id: Identifier[111,116] name="after"
      init: Literal[119,120] value=1 raw="1"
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
          
         
              
              
                   
          
  
 
const after = 1;

```
