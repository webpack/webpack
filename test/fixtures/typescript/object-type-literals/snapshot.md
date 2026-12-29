## blanks: code

```
let shape   
                     
               
               
                           
                        
                        
                             
                    
                         
             
            
                    
  = {};
let mapped                         ;
let empty     = {};

```

## tokenizes: tokens

```
name[0,3] name[4,9] =[272,273] {[274,275] }[275,276] ;[276,277] name[278,281] name[282,288] ;[313,314] name[315,318] name[319,324] =[329,330] {[331,332] }[332,333] ;[333,334] end=335
```

## parses: tree

```
Program[0,335] sourceType="module"
  body[0]: VariableDeclaration[0,277] kind="let"
    declarations: VariableDeclarator[4,276]
      id: Identifier[4,9] name="shape"
      init: ObjectExpression[274,276]
  body[1]: VariableDeclaration[278,314] kind="let"
    declarations: VariableDeclarator[282,288]
      id: Identifier[282,288] name="mapped"
  body[2]: VariableDeclaration[315,334] kind="let"
    declarations: VariableDeclarator[319,333]
      id: Identifier[319,324] name="empty"
      init: ObjectExpression[331,333]
```

## prints {"mode":"beautify"}: code

```
let shape = {};
let mapped;
let empty = {};
```

## prints {"mode":"minify"}: code

```
let shape={};let mapped;let empty={};
```

## prints {"mode":"copy"}: code

```
let shape   
                     
               
               
                           
                        
                        
                             
                    
                         
             
            
                    
  = {};
let mapped                         ;
let empty     = {};

```
