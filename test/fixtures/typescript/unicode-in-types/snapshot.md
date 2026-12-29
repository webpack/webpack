## blanks: code

```
let x         = 1;
;                  
;                         
let after = "é";

```

## tokenizes: tokens

```
name[0,3] name[4,5] =[14,15] num[16,17] ;[17,18] ;[19,20] ;[39,40] name[66,69] name[70,75] =[76,77] string[78,81|79,80]="é" ;[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="let"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,5] name="x"
      init: Literal[16,17] value=1 raw="1"
  body[1]: VariableDeclaration[66,82] kind="let"
    declarations: VariableDeclarator[70,81]
      id: Identifier[70,75] name="after"
      init: Literal[78,81] value="é" raw="\"é\""
```

## prints {"mode":"beautify"}: code

```
let x = 1;
let after = "é";
```

## prints {"mode":"minify"}: code

```
let x=1;let after="é";
```

## prints {"mode":"copy"}: code

```
let x         = 1;
;                  
;                         
let after = "é";

```
