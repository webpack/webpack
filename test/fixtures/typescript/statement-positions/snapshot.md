## blanks: code

```
if (condition) ;              
if (condition) {} else ;                      
while (condition) ;                 
for (;;) ;             
do ;              while (condition);

```

## tokenizes: tokens

```
if[0,2] ([3,4] name[4,13] )[13,14] ;[15,16] if[31,33] ([34,35] name[35,44] )[44,45] {[46,47] }[47,48] else[49,53] ;[54,55] while[78,83] ([84,85] name[85,94] )[94,95] ;[96,97] for[115,118] ([119,120] ;[120,121] ;[121,122] )[122,123] ;[124,125] do[139,141] ;[142,143] while[157,162] ([163,164] name[164,173] )[173,174] ;[174,175] end=176
```

## parses: tree

```
Program[0,176] sourceType="module"
  body[0]: IfStatement[0,16]
    test: Identifier[4,13] name="condition"
    consequent: EmptyStatement[15,16]
  body[1]: IfStatement[31,55]
    test: Identifier[35,44] name="condition"
    consequent: BlockStatement[46,48]
    alternate: EmptyStatement[54,55]
  body[2]: WhileStatement[78,97]
    test: Identifier[85,94] name="condition"
    body: EmptyStatement[96,97]
  body[3]: ForStatement[115,125]
    body: EmptyStatement[124,125]
  body[4]: DoWhileStatement[139,175]
    body: EmptyStatement[142,143]
    test: Identifier[164,173] name="condition"
```

## prints {"mode":"beautify"}: code

```
if (condition) ;
if (condition) {} else ;
while (condition) ;
for (;;) ;
do {} while (condition);
```

## prints {"mode":"minify"}: code

```
if(condition);if(condition){}else;while(condition);for(;;);do{}while(condition);
```

## prints {"mode":"copy"}: code

```
if (condition) ;              
if (condition) {} else ;                      
while (condition) ;                 
for (;;) ;             
do ;              while (condition);

```
