## blanks: code

```
let single     ;
let double     ;
let negative    ;
let big      ;
let truthy      ;
let falsy       ;
let empty      ;
let missing           ;
let nothing      ;
let thisType      ;
let template            ;

```

## tokenizes: tokens

```
name[0,3] name[4,10] ;[15,16] name[17,20] name[21,27] ;[32,33] name[34,37] name[38,46] ;[50,51] name[52,55] name[56,59] ;[65,66] name[67,70] name[71,77] ;[83,84] name[85,88] name[89,94] ;[101,102] name[103,106] name[107,112] ;[118,119] name[120,123] name[124,131] ;[142,143] name[144,147] name[148,155] ;[161,162] name[163,166] name[167,175] ;[181,182] name[183,186] name[187,195] ;[207,208] end=209
```

## parses: tree

```
Program[0,209] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,10] name="single"
  body[1]: VariableDeclaration[17,33] kind="let"
    declarations: VariableDeclarator[21,27]
      id: Identifier[21,27] name="double"
  body[2]: VariableDeclaration[34,51] kind="let"
    declarations: VariableDeclarator[38,46]
      id: Identifier[38,46] name="negative"
  body[3]: VariableDeclaration[52,66] kind="let"
    declarations: VariableDeclarator[56,59]
      id: Identifier[56,59] name="big"
  body[4]: VariableDeclaration[67,84] kind="let"
    declarations: VariableDeclarator[71,77]
      id: Identifier[71,77] name="truthy"
  body[5]: VariableDeclaration[85,102] kind="let"
    declarations: VariableDeclarator[89,94]
      id: Identifier[89,94] name="falsy"
  body[6]: VariableDeclaration[103,119] kind="let"
    declarations: VariableDeclarator[107,112]
      id: Identifier[107,112] name="empty"
  body[7]: VariableDeclaration[120,143] kind="let"
    declarations: VariableDeclarator[124,131]
      id: Identifier[124,131] name="missing"
  body[8]: VariableDeclaration[144,162] kind="let"
    declarations: VariableDeclarator[148,155]
      id: Identifier[148,155] name="nothing"
  body[9]: VariableDeclaration[163,182] kind="let"
    declarations: VariableDeclarator[167,175]
      id: Identifier[167,175] name="thisType"
  body[10]: VariableDeclaration[183,208] kind="let"
    declarations: VariableDeclarator[187,195]
      id: Identifier[187,195] name="template"
```

## prints {"mode":"beautify"}: code

```
let single;
let double;
let negative;
let big;
let truthy;
let falsy;
let empty;
let missing;
let nothing;
let thisType;
let template;
```

## prints {"mode":"minify"}: code

```
let single;let double;let negative;let big;let truthy;let falsy;let empty;let missing;let nothing;let thisType;let template;
```

## prints {"mode":"copy"}: code

```
let single     ;
let double     ;
let negative    ;
let big      ;
let truthy      ;
let falsy       ;
let empty      ;
let missing           ;
let nothing      ;
let thisType      ;
let template            ;

```

## writes TypeScript's nodes: tree

```
Program[0,209] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,15] name="single"
        typeAnnotation: TSTypeAnnotation[10,15]
          typeAnnotation: TSLiteralType[12,15]
            literal: Literal[12,15] value="a" raw="'a'"
  body[1]: VariableDeclaration[17,33] kind="let"
    declarations: VariableDeclarator[21,32]
      id: Identifier[21,32] name="double"
        typeAnnotation: TSTypeAnnotation[27,32]
          typeAnnotation: TSLiteralType[29,32]
            literal: Literal[29,32] value="b" raw="\"b\""
  body[2]: VariableDeclaration[34,51] kind="let"
    declarations: VariableDeclarator[38,50]
      id: Identifier[38,50] name="negative"
        typeAnnotation: TSTypeAnnotation[46,50]
          typeAnnotation: TSLiteralType[48,50]
            literal: UnaryExpression[48,50] prefix operator="-"
              argument: Literal[49,50] value=1 raw="1"
  body[3]: VariableDeclaration[52,66] kind="let"
    declarations: VariableDeclarator[56,65]
      id: Identifier[56,65] name="big"
        typeAnnotation: TSTypeAnnotation[59,65]
          typeAnnotation: TSLiteralType[61,65]
            literal: Literal[61,65] value=100n raw="100n"
  body[4]: VariableDeclaration[67,84] kind="let"
    declarations: VariableDeclarator[71,83]
      id: Identifier[71,83] name="truthy"
        typeAnnotation: TSTypeAnnotation[77,83]
          typeAnnotation: TSLiteralType[79,83]
            literal: Literal[79,83] value=true raw="true"
  body[5]: VariableDeclaration[85,102] kind="let"
    declarations: VariableDeclarator[89,101]
      id: Identifier[89,101] name="falsy"
        typeAnnotation: TSTypeAnnotation[94,101]
          typeAnnotation: TSLiteralType[96,101]
            literal: Literal[96,101] value=false raw="false"
  body[6]: VariableDeclaration[103,119] kind="let"
    declarations: VariableDeclarator[107,118]
      id: Identifier[107,118] name="empty"
        typeAnnotation: TSTypeAnnotation[112,118]
          typeAnnotation: TSNullKeyword[114,118]
  body[7]: VariableDeclaration[120,143] kind="let"
    declarations: VariableDeclarator[124,142]
      id: Identifier[124,142] name="missing"
        typeAnnotation: TSTypeAnnotation[131,142]
          typeAnnotation: TSUndefinedKeyword[133,142]
  body[8]: VariableDeclaration[144,162] kind="let"
    declarations: VariableDeclarator[148,161]
      id: Identifier[148,161] name="nothing"
        typeAnnotation: TSTypeAnnotation[155,161]
          typeAnnotation: TSVoidKeyword[157,161]
  body[9]: VariableDeclaration[163,182] kind="let"
    declarations: VariableDeclarator[167,181]
      id: Identifier[167,181] name="thisType"
        typeAnnotation: TSTypeAnnotation[175,181]
          typeAnnotation: TSThisType[177,181]
  body[10]: VariableDeclaration[183,208] kind="let"
    declarations: VariableDeclarator[187,207]
      id: Identifier[187,207] name="template"
        typeAnnotation: TSTypeAnnotation[195,207]
          typeAnnotation: TSTemplateLiteralType[197,207]
            quasis[0]: TemplateElement[198,199] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[205,206] value={"raw":"c","cooked":"c"} tail
            types: TSLiteralType[201,204]
              literal: Literal[201,204] value="b" raw="\"b\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let single: "a";
let double: "b";
let negative: -1;
let big: 100n;
let truthy: true;
let falsy: false;
let empty: null;
let missing: undefined;
let nothing: void;
let thisType: this;
let template: `a${"b"}c`;
```

## prints {"typescript":true,"mode":"minify"}: code

```
let single:"a";let double:"b";let negative:-1;let big:100n;let truthy:true;let falsy:false;let empty:null;let missing:undefined;let nothing:void;let thisType:this;let template:`a${"b"}c`;
```
