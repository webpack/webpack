## blanks: code

```
let named                                                                     ;
let lines   
                  
               
 ;
let unterminated             ;

```

## tokenizes: tokens

```
name[0,3] name[4,9] ;[78,79] name[80,83] name[84,89] ;[129,130] name[131,134] name[135,147] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: VariableDeclaration[0,79] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="named"
  body[1]: VariableDeclaration[80,130] kind="let"
    declarations: VariableDeclarator[84,89]
      id: Identifier[84,89] name="lines"
  body[2]: VariableDeclaration[131,161] kind="let"
    declarations: VariableDeclarator[135,147]
      id: Identifier[135,147] name="unterminated"
```

## prints {"mode":"beautify"}: code

```
let named;
let lines;
let unterminated;
```

## prints {"mode":"minify"}: code

```
let named;let lines;let unterminated;
```

## prints {"mode":"copy"}: code

```
let named                                                                     ;
let lines   
                  
               
 ;
let unterminated             ;

```
