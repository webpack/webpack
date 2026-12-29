## blanks: code

```
let plain                  ;
let named                                                      ;
let optional           ;
let spread                       ;
let empty     = [];
let readonlyTuple                           ;

```

## tokenizes: tokens

```
name[0,3] name[4,9] ;[27,28] name[29,32] name[33,38] ;[92,93] name[94,97] name[98,106] ;[117,118] name[119,122] name[123,129] ;[152,153] name[154,157] name[158,163] =[168,169] [[170,171] ][171,172] ;[172,173] name[174,177] name[178,191] ;[218,219] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="plain"
  body[1]: VariableDeclaration[29,93] kind="let"
    declarations: VariableDeclarator[33,38]
      id: Identifier[33,38] name="named"
  body[2]: VariableDeclaration[94,118] kind="let"
    declarations: VariableDeclarator[98,106]
      id: Identifier[98,106] name="optional"
  body[3]: VariableDeclaration[119,153] kind="let"
    declarations: VariableDeclarator[123,129]
      id: Identifier[123,129] name="spread"
  body[4]: VariableDeclaration[154,173] kind="let"
    declarations: VariableDeclarator[158,172]
      id: Identifier[158,163] name="empty"
      init: ArrayExpression[170,172]
  body[5]: VariableDeclaration[174,219] kind="let"
    declarations: VariableDeclarator[178,191]
      id: Identifier[178,191] name="readonlyTuple"
```

## prints {"mode":"beautify"}: code

```
let plain;
let named;
let optional;
let spread;
let empty = [];
let readonlyTuple;
```

## prints {"mode":"minify"}: code

```
let plain;let named;let optional;let spread;let empty=[];let readonlyTuple;
```

## prints {"mode":"copy"}: code

```
let plain                  ;
let named                                                      ;
let optional           ;
let spread                       ;
let empty     = [];
let readonlyTuple                           ;

```
