## blanks: code

```
let callback                                                    ;
let nested                                       ;
let constructor                  ;
let abstractConstructor                           ;
let grouped                     ;
let generic                    ;
let destructured                                                ;
let optional                                  ;
let thisParameter                                      ;

```

## tokenizes: tokens

```
name[0,3] name[4,12] ;[64,65] name[66,69] name[70,76] ;[115,116] name[117,120] name[121,132] ;[150,151] name[152,155] name[156,175] ;[202,203] name[204,207] name[208,215] ;[236,237] name[238,241] name[242,249] ;[269,270] name[271,274] name[275,287] ;[335,336] name[337,340] name[341,349] ;[383,384] name[385,388] name[389,402] ;[440,441] end=442
```

## parses: tree

```
Program[0,442] sourceType="module"
  body[0]: VariableDeclaration[0,65] kind="let"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,12] name="callback"
  body[1]: VariableDeclaration[66,116] kind="let"
    declarations: VariableDeclarator[70,76]
      id: Identifier[70,76] name="nested"
  body[2]: VariableDeclaration[117,151] kind="let"
    declarations: VariableDeclarator[121,132]
      id: Identifier[121,132] name="constructor"
  body[3]: VariableDeclaration[152,203] kind="let"
    declarations: VariableDeclarator[156,175]
      id: Identifier[156,175] name="abstractConstructor"
  body[4]: VariableDeclaration[204,237] kind="let"
    declarations: VariableDeclarator[208,215]
      id: Identifier[208,215] name="grouped"
  body[5]: VariableDeclaration[238,270] kind="let"
    declarations: VariableDeclarator[242,249]
      id: Identifier[242,249] name="generic"
  body[6]: VariableDeclaration[271,336] kind="let"
    declarations: VariableDeclarator[275,287]
      id: Identifier[275,287] name="destructured"
  body[7]: VariableDeclaration[337,384] kind="let"
    declarations: VariableDeclarator[341,349]
      id: Identifier[341,349] name="optional"
  body[8]: VariableDeclaration[385,441] kind="let"
    declarations: VariableDeclarator[389,402]
      id: Identifier[389,402] name="thisParameter"
```

## prints {"mode":"beautify"}: code

```
let callback;
let nested;
let constructor;
let abstractConstructor;
let grouped;
let generic;
let destructured;
let optional;
let thisParameter;
```

## prints {"mode":"minify"}: code

```
let callback;let nested;let constructor;let abstractConstructor;let grouped;let generic;let destructured;let optional;let thisParameter;
```

## prints {"mode":"copy"}: code

```
let callback                                                    ;
let nested                                       ;
let constructor                  ;
let abstractConstructor                           ;
let grouped                     ;
let generic                    ;
let destructured                                                ;
let optional                                  ;
let thisParameter                                      ;

```
