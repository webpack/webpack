## blanks: code

```
let first = value ;      
(1);
let second = value ;             
[1];
let third = value        
-1;
let fourth = value ;      
`tag`;
let fifth = value               
++counter;

```

## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] name[12,17] ;[18,19] ([26,27] num[27,28] )[28,29] ;[29,30] name[31,34] name[35,41] =[42,43] name[44,49] ;[50,51] [[65,66] num[66,67] ][67,68] ;[68,69] name[70,73] name[74,79] =[80,81] name[82,87] +/-[96,97] num[97,98] ;[98,99] name[100,103] name[104,110] =[111,112] name[113,118] ;[119,120] `[127,128] template[128,131] `[131,132] ;[132,133] name[134,137] name[138,143] =[144,145] name[146,151] ++/--[167,169] name[169,176] ;[176,177] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="let"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,9] name="first"
      init: Identifier[12,17] name="value"
  body[1]: ExpressionStatement[26,30]
    expression: Literal[27,28] value=1 raw="1"
  body[2]: VariableDeclaration[31,49] kind="let"
    declarations: VariableDeclarator[35,49]
      id: Identifier[35,41] name="second"
      init: Identifier[44,49] name="value"
  body[3]: ExpressionStatement[65,69]
    expression: ArrayExpression[65,68]
      elements: Literal[66,67] value=1 raw="1"
  body[4]: VariableDeclaration[70,99] kind="let"
    declarations: VariableDeclarator[74,98]
      id: Identifier[74,79] name="third"
      init: BinaryExpression[82,98] operator="-"
        left: Identifier[82,87] name="value"
        right: Literal[97,98] value=1 raw="1"
  body[5]: VariableDeclaration[100,118] kind="let"
    declarations: VariableDeclarator[104,118]
      id: Identifier[104,110] name="fourth"
      init: Identifier[113,118] name="value"
  body[6]: ExpressionStatement[127,133]
    expression: TemplateLiteral[127,132]
      quasis: TemplateElement[128,131] value={"raw":"tag","cooked":"tag"} tail
  body[7]: VariableDeclaration[134,151] kind="let"
    declarations: VariableDeclarator[138,151]
      id: Identifier[138,143] name="fifth"
      init: Identifier[146,151] name="value"
  body[8]: ExpressionStatement[167,177]
    expression: UpdateExpression[167,176] prefix operator="++"
      argument: Identifier[169,176] name="counter"
```

## prints {"mode":"beautify"}: code

```
let first = value;
1;
let second = value;
[1];
let third = value - 1;
let fourth = value;
`tag`;
let fifth = value;
++counter;
```

## prints {"mode":"minify"}: code

```
let first=value;1;let second=value;[1];let third=value-1;let fourth=value;`tag`;let fifth=value;++counter;
```

## prints {"mode":"copy"}: code

```
let first = value ;      
(1);
let second = value ;             
[1];
let third = value        
-1;
let fourth = value ;      
`tag`;
let fifth = value               
++counter;

```

## writes TypeScript's nodes: tree

```
Program[0,178] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="let"
    declarations: VariableDeclarator[4,25]
      id: Identifier[4,9] name="first"
      init: TSAsExpression[12,25]
        expression: Identifier[12,17] name="value"
        typeAnnotation: TSTypeReference[21,25]
          typeName: Identifier[21,25] name="Type"
  body[1]: ExpressionStatement[26,30]
    expression: Literal[27,28] value=1 raw="1"
  body[2]: VariableDeclaration[31,64] kind="let"
    declarations: VariableDeclarator[35,64]
      id: Identifier[35,41] name="second"
      init: TSSatisfiesExpression[44,64]
        expression: Identifier[44,49] name="value"
        typeAnnotation: TSTypeReference[60,64]
          typeName: Identifier[60,64] name="Type"
  body[3]: ExpressionStatement[65,69]
    expression: ArrayExpression[65,68]
      elements: Literal[66,67] value=1 raw="1"
  body[4]: VariableDeclaration[70,99] kind="let"
    declarations: VariableDeclarator[74,98]
      id: Identifier[74,79] name="third"
      init: BinaryExpression[82,98] operator="-"
        left: TSAsExpression[82,95]
          expression: Identifier[82,87] name="value"
          typeAnnotation: TSTypeReference[91,95]
            typeName: Identifier[91,95] name="Type"
        right: Literal[97,98] value=1 raw="1"
  body[5]: VariableDeclaration[100,126] kind="let"
    declarations: VariableDeclarator[104,126]
      id: Identifier[104,110] name="fourth"
      init: TSAsExpression[113,126]
        expression: Identifier[113,118] name="value"
        typeAnnotation: TSTypeReference[122,126]
          typeName: Identifier[122,126] name="Type"
  body[6]: ExpressionStatement[127,133]
    expression: TemplateLiteral[127,132]
      quasis: TemplateElement[128,131] value={"raw":"tag","cooked":"tag"} tail
  body[7]: VariableDeclaration[134,166] kind="let"
    declarations: VariableDeclarator[138,166]
      id: Identifier[138,143] name="fifth"
      init: TSSatisfiesExpression[146,166]
        expression: Identifier[146,151] name="value"
        typeAnnotation: TSTypeReference[162,166]
          typeName: Identifier[162,166] name="Type"
  body[8]: ExpressionStatement[167,177]
    expression: UpdateExpression[167,176] prefix operator="++"
      argument: Identifier[169,176] name="counter"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let first = value as Type;
1;
let second = value satisfies Type;
[1];
let third = (value as Type) - 1;
let fourth = value as Type;
`tag`;
let fifth = value satisfies Type;
++counter;
```

## prints {"typescript":true,"mode":"minify"}: code

```
let first=value as Type;1;let second=value satisfies Type;[1];let third=(value as Type)-1;let fourth=value as Type;`tag`;let fifth=value satisfies Type;++counter;
```
