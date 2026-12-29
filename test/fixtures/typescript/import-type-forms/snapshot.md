## blanks: code

```
;                              
;                                              
const after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[32,33] const[80,85] name[86,91] =[92,93] num[94,95] ;[95,96] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body: VariableDeclaration[80,96] kind="const"
    declarations: VariableDeclarator[86,95]
      id: Identifier[86,91] name="after"
      init: Literal[94,95] value=1 raw="1"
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
const after = 1;

```
