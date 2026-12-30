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

## writes TypeScript's nodes: tree

```
Program[0,442] sourceType="module"
  body[0]: VariableDeclaration[0,65] kind="let"
    declarations: VariableDeclarator[4,64]
      id: Identifier[4,64] name="callback"
        typeAnnotation: TSTypeAnnotation[12,64]
          typeAnnotation: TSFunctionType[14,64]
            params[0]: Identifier[15,34] name="error"
              typeAnnotation: TSTypeAnnotation[20,34]
                typeAnnotation: TSUnionType[22,34]
                  types[0]: TSTypeReference[22,27]
                    typeName: Identifier[22,27] name="Error"
                  types[1]: TSNullKeyword[30,34]
            params[1]: RestElement[36,55]
              argument: Identifier[39,45] name="values"
              typeAnnotation: TSTypeAnnotation[45,55]
                typeAnnotation: TSArrayType[47,55]
                  elementType: TSNumberKeyword[47,53]
            returnType: TSTypeAnnotation[57,64]
              typeAnnotation: TSVoidKeyword[60,64]
  body[1]: VariableDeclaration[66,116] kind="let"
    declarations: VariableDeclarator[70,115]
      id: Identifier[70,115] name="nested"
        typeAnnotation: TSTypeAnnotation[76,115]
          typeAnnotation: TSFunctionType[78,115]
            params: Identifier[79,88] name="a"
              typeAnnotation: TSTypeAnnotation[80,88]
                typeAnnotation: TSNumberKeyword[82,88]
            returnType: TSTypeAnnotation[90,115]
              typeAnnotation: TSFunctionType[93,115]
                params: Identifier[94,103] name="b"
                  typeAnnotation: TSTypeAnnotation[95,103]
                    typeAnnotation: TSStringKeyword[97,103]
                returnType: TSTypeAnnotation[105,115]
                  typeAnnotation: TSBooleanKeyword[108,115]
  body[2]: VariableDeclaration[117,151] kind="let"
    declarations: VariableDeclarator[121,150]
      id: Identifier[121,150] name="constructor"
        typeAnnotation: TSTypeAnnotation[132,150]
          typeAnnotation: TSConstructorType[134,150]
            returnType: TSTypeAnnotation[141,150]
              typeAnnotation: TSObjectKeyword[144,150]
  body[3]: VariableDeclaration[152,203] kind="let"
    declarations: VariableDeclarator[156,202]
      id: Identifier[156,202] name="abstractConstructor"
        typeAnnotation: TSTypeAnnotation[175,202]
          typeAnnotation: TSConstructorType[177,202] abstract
            returnType: TSTypeAnnotation[193,202]
              typeAnnotation: TSObjectKeyword[196,202]
  body[4]: VariableDeclaration[204,237] kind="let"
    declarations: VariableDeclarator[208,236]
      id: Identifier[208,236] name="grouped"
        typeAnnotation: TSTypeAnnotation[215,236]
          typeAnnotation: TSUnionType[217,236]
            types[0]: TSFunctionType[218,228]
              returnType: TSTypeAnnotation[221,228]
                typeAnnotation: TSVoidKeyword[224,228]
            types[1]: TSNullKeyword[232,236]
  body[5]: VariableDeclaration[238,270] kind="let"
    declarations: VariableDeclarator[242,269]
      id: Identifier[242,269] name="generic"
        typeAnnotation: TSTypeAnnotation[249,269]
          typeAnnotation: TSFunctionType[251,269]
            typeParameters: TSTypeParameterDeclaration[251,254]
              params: TSTypeParameter[252,253]
                name: Identifier[252,253] name="T"
            params: Identifier[255,263] name="value"
              typeAnnotation: TSTypeAnnotation[260,263]
                typeAnnotation: TSTypeReference[262,263]
                  typeName: Identifier[262,263] name="T"
            returnType: TSTypeAnnotation[265,269]
              typeAnnotation: TSTypeReference[268,269]
                typeName: Identifier[268,269] name="T"
  body[6]: VariableDeclaration[271,336] kind="let"
    declarations: VariableDeclarator[275,335]
      id: Identifier[275,335] name="destructured"
        typeAnnotation: TSTypeAnnotation[287,335]
          typeAnnotation: TSFunctionType[289,335]
            params: ObjectPattern[290,324]
              properties[0]: Property[292,293] shorthand kind="init"
                key: Identifier[292,293] name="a"
                value: Identifier[292,293] name="a"
              properties[1]: Property[295,296] shorthand kind="init"
                key: Identifier[295,296] name="b"
                value: Identifier[295,296] name="b"
              typeAnnotation: TSTypeAnnotation[298,324]
                typeAnnotation: TSTypeLiteral[300,324]
                  members[0]: TSPropertySignature[302,312]
                    key: Identifier[302,303] name="a"
                    typeAnnotation: TSTypeAnnotation[303,311]
                      typeAnnotation: TSNumberKeyword[305,311]
                  members[1]: TSPropertySignature[313,322]
                    key: Identifier[313,314] name="b"
                    typeAnnotation: TSTypeAnnotation[314,322]
                      typeAnnotation: TSNumberKeyword[316,322]
            returnType: TSTypeAnnotation[326,335]
              typeAnnotation: TSNumberKeyword[329,335]
  body[7]: VariableDeclaration[337,384] kind="let"
    declarations: VariableDeclarator[341,383]
      id: Identifier[341,383] name="optional"
        typeAnnotation: TSTypeAnnotation[349,383]
          typeAnnotation: TSFunctionType[351,383]
            params[0]: Identifier[352,362] name="a" optional
              typeAnnotation: TSTypeAnnotation[354,362]
                typeAnnotation: TSNumberKeyword[356,362]
            params[1]: Identifier[364,374] name="b" optional
              typeAnnotation: TSTypeAnnotation[366,374]
                typeAnnotation: TSStringKeyword[368,374]
            returnType: TSTypeAnnotation[376,383]
              typeAnnotation: TSVoidKeyword[379,383]
  body[8]: VariableDeclaration[385,441] kind="let"
    declarations: VariableDeclarator[389,440]
      id: Identifier[389,440] name="thisParameter"
        typeAnnotation: TSTypeAnnotation[402,440]
          typeAnnotation: TSFunctionType[404,440]
            params[0]: Identifier[405,417] name="this"
              typeAnnotation: TSTypeAnnotation[409,417]
                typeAnnotation: TSTypeReference[411,417]
                  typeName: Identifier[411,417] name="Window"
            params[1]: Identifier[419,431] name="event"
              typeAnnotation: TSTypeAnnotation[424,431]
                typeAnnotation: TSTypeReference[426,431]
                  typeName: Identifier[426,431] name="Event"
            returnType: TSTypeAnnotation[433,440]
              typeAnnotation: TSVoidKeyword[436,440]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let callback: (error: Error | null, ...values: number[]) => void;
let nested: (a: number) => (b: string) => boolean;
let constructor: new () => object;
let abstractConstructor: abstract new () => object;
let grouped: (() => void) | null;
let generic: <T>(value: T) => T;
let destructured: ({ a, b }: { a: number; b: number }) => number;
let optional: (a?: number, b?: string) => void;
let thisParameter: (this: Window, event: Event) => void;
```

## prints {"typescript":true,"mode":"minify"}: code

```
let callback:(error:Error|null,...values:number[])=>void;let nested:(a:number)=>(b:string)=>boolean;let constructor:new()=>object;let abstractConstructor:abstract new()=>object;let grouped:(()=>void)|null;let generic:<T>(value:T)=>T;let destructured:({a,b}:{a:number;b:number})=>number;let optional:(a?:number,b?:string)=>void;let thisParameter:(this:Window,event:Event)=>void;
```
