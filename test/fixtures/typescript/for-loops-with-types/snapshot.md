## blanks: code

```
for (const item of items            ) {}
for (const key in object          ) {}
for (let i         = 0; i < 10; i++) {}
for (let i = 0          ; i < 10; i++) {}

```

## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] name[11,15] name[16,18] name[19,24] )[36,37] {[38,39] }[39,40] for[41,44] ([45,46] const[46,51] name[52,55] in[56,58] name[59,65] )[75,76] {[77,78] }[78,79] for[80,83] ([84,85] name[85,88] name[89,90] =[99,100] num[101,102] ;[102,103] name[104,105] </>/<=/>=[106,107] num[108,110] ;[110,111] name[112,113] ++/--[113,115] )[115,116] {[117,118] }[118,119] for[120,123] ([124,125] name[125,128] name[129,130] =[131,132] num[133,134] ;[144,145] name[146,147] </>/<=/>=[148,149] num[150,152] ;[152,153] name[154,155] ++/--[155,157] )[157,158] {[159,160] }[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: ForOfStatement[0,40]
    left: VariableDeclaration[5,15] kind="const"
      declarations: VariableDeclarator[11,15]
        id: Identifier[11,15] name="item"
    right: Identifier[19,24] name="items"
    body: BlockStatement[38,40]
  body[1]: ForInStatement[41,79]
    left: VariableDeclaration[46,55] kind="const"
      declarations: VariableDeclarator[52,55]
        id: Identifier[52,55] name="key"
    right: Identifier[59,65] name="object"
    body: BlockStatement[77,79]
  body[2]: ForStatement[80,119]
    init: VariableDeclaration[85,102] kind="let"
      declarations: VariableDeclarator[89,102]
        id: Identifier[89,90] name="i"
        init: Literal[101,102] value=0 raw="0"
    test: BinaryExpression[104,110] operator="<"
      left: Identifier[104,105] name="i"
      right: Literal[108,110] value=10 raw="10"
    update: UpdateExpression[112,115] operator="++"
      argument: Identifier[112,113] name="i"
    body: BlockStatement[117,119]
  body[3]: ForStatement[120,161]
    init: VariableDeclaration[125,134] kind="let"
      declarations: VariableDeclarator[129,134]
        id: Identifier[129,130] name="i"
        init: Literal[133,134] value=0 raw="0"
    test: BinaryExpression[146,152] operator="<"
      left: Identifier[146,147] name="i"
      right: Literal[150,152] value=10 raw="10"
    update: UpdateExpression[154,157] operator="++"
      argument: Identifier[154,155] name="i"
    body: BlockStatement[159,161]
```

## prints {"mode":"beautify"}: code

```
for (const item of items) {}
for (const key in object) {}
for (let i = 0; i < 10; i++) {}
for (let i = 0; i < 10; i++) {}
```

## prints {"mode":"minify"}: code

```
for(const item of items){}for(const key in object){}for(let i=0;i<10;i++){}for(let i=0;i<10;i++){}
```

## prints {"mode":"copy"}: code

```
for (const item of items            ) {}
for (const key in object          ) {}
for (let i         = 0; i < 10; i++) {}
for (let i = 0          ; i < 10; i++) {}

```

## writes TypeScript's nodes: tree

```
Program[0,162] sourceType="module"
  body[0]: ForOfStatement[0,40]
    left: VariableDeclaration[5,15] kind="const"
      declarations: VariableDeclarator[11,15]
        id: Identifier[11,15] name="item"
    right: TSAsExpression[19,36]
      expression: Identifier[19,24] name="items"
      typeAnnotation: TSArrayType[28,36]
        elementType: TSStringKeyword[28,34]
    body: BlockStatement[38,40]
  body[1]: ForInStatement[41,79]
    left: VariableDeclaration[46,55] kind="const"
      declarations: VariableDeclarator[52,55]
        id: Identifier[52,55] name="key"
    right: TSAsExpression[59,75]
      expression: Identifier[59,65] name="object"
      typeAnnotation: TSObjectKeyword[69,75]
    body: BlockStatement[77,79]
  body[2]: ForStatement[80,119]
    init: VariableDeclaration[85,102] kind="let"
      declarations: VariableDeclarator[89,102]
        id: Identifier[89,98] name="i"
          typeAnnotation: TSTypeAnnotation[90,98]
            typeAnnotation: TSNumberKeyword[92,98]
        init: Literal[101,102] value=0 raw="0"
    test: BinaryExpression[104,110] operator="<"
      left: Identifier[104,105] name="i"
      right: Literal[108,110] value=10 raw="10"
    update: UpdateExpression[112,115] operator="++"
      argument: Identifier[112,113] name="i"
    body: BlockStatement[117,119]
  body[3]: ForStatement[120,161]
    init: VariableDeclaration[125,144] kind="let"
      declarations: VariableDeclarator[129,144]
        id: Identifier[129,130] name="i"
        init: TSAsExpression[133,144]
          expression: Literal[133,134] value=0 raw="0"
          typeAnnotation: TSNumberKeyword[138,144]
    test: BinaryExpression[146,152] operator="<"
      left: Identifier[146,147] name="i"
      right: Literal[150,152] value=10 raw="10"
    update: UpdateExpression[154,157] operator="++"
      argument: Identifier[154,155] name="i"
    body: BlockStatement[159,161]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
for (const item of items as string[]) {}
for (const key in object as object) {}
for (let i: number = 0; i < 10; i++) {}
for (let i = 0 as number; i < 10; i++) {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
for(const item of items as string[]){}for(const key in object as object){}for(let i:number=0;i<10;i++){}for(let i=0 as number;i<10;i++){}
```
