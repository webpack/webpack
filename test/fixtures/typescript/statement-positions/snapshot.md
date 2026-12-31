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

## writes TypeScript's nodes: tree

```
Program[0,176] sourceType="module"
  body[0]: IfStatement[0,30]
    test: Identifier[4,13] name="condition"
    consequent: TSTypeAliasDeclaration[15,30]
      id: Identifier[20,25] name="Alias"
      typeAnnotation: TSLiteralType[28,29]
        literal: Literal[28,29] value=1 raw="1"
  body[1]: IfStatement[31,77]
    test: Identifier[35,44] name="condition"
    consequent: BlockStatement[46,48]
    alternate: VariableDeclaration[54,77] declare kind="const"
      declarations: VariableDeclarator[68,76]
        id: Identifier[68,76] name="value"
          typeAnnotation: TSTypeAnnotation[73,76]
            typeAnnotation: TSLiteralType[75,76]
              literal: Literal[75,76] value=1 raw="1"
  body[2]: WhileStatement[78,114]
    test: Identifier[85,94] name="condition"
    body: TSInterfaceDeclaration[96,114]
      id: Identifier[106,111] name="Shape"
      body: TSInterfaceBody[112,114]
  body[3]: ForStatement[115,138]
    body: TSTypeAliasDeclaration[124,138]
      id: Identifier[129,133] name="Loop"
      typeAnnotation: TSLiteralType[136,137]
        literal: Literal[136,137] value=1 raw="1"
  body[4]: DoWhileStatement[139,175]
    body: TSTypeAliasDeclaration[142,156]
      id: Identifier[147,151] name="Body"
      typeAnnotation: TSLiteralType[154,155]
        literal: Literal[154,155] value=1 raw="1"
    test: Identifier[164,173] name="condition"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
if (condition) type Alias = 1;
if (condition) {} else declare const value: 1;
while (condition) interface Shape {}
for (;;) type Loop = 1;
do {
  type Body = 1;
} while (condition);
```

## prints {"typescript":true,"mode":"minify"}: code

```
if(condition)type Alias=1;if(condition){}else declare const value:1;while(condition)interface Shape{}for(;;)type Loop=1;do{type Body=1}while(condition);
```
