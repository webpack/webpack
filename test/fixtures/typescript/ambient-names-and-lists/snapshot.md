## blanks: code

```
;                                                 
;                                        
;                                            
;                                                 

```

## writes TypeScript's nodes: tree

```
Program[0,190] sourceType="module"
  body[0]: TSDeclareFunction[0,50] declare
    id: Identifier[17,21] name="rest"
    params: RestElement[22,41]
      argument: Identifier[25,31] name="values"
      typeAnnotation: TSTypeAnnotation[31,41]
        typeAnnotation: TSArrayType[33,41]
          elementType: TSStringKeyword[33,39]
    returnType: TSTypeAnnotation[43,49]
      typeAnnotation: TSVoidKeyword[45,49]
  body[1]: TSDeclareFunction[51,92] declare
    id: Identifier[68,72] name="eval"
    params: Identifier[73,85] name="code"
      typeAnnotation: TSTypeAnnotation[77,85]
        typeAnnotation: TSStringKeyword[79,85]
    returnType: TSTypeAnnotation[86,91]
      typeAnnotation: TSAnyKeyword[88,91]
  body[2]: TSDeclareFunction[93,138] declare
    id: Identifier[110,115] name="named"
    params: Identifier[116,130] name="static"
      typeAnnotation: TSTypeAnnotation[122,130]
        typeAnnotation: TSStringKeyword[124,130]
    returnType: TSTypeAnnotation[131,137]
      typeAnnotation: TSVoidKeyword[133,137]
  body[3]: ClassDeclaration[139,189] declare
    id: Identifier[153,163] name="Signatures"
    body: ClassBody[164,189]
      body: MethodDefinition[166,187] static kind="method"
        key: PrivateIdentifier[173,178] name="open"
        value: TSEmptyBodyFunctionExpression[178,187]
          returnType: TSTypeAnnotation[180,186]
            typeAnnotation: TSVoidKeyword[182,186]
```

## tokenizes: tokens

```
;[0,1] ;[51,52] ;[93,94] ;[139,140] end=190
```

## parses: tree

```
Program[0,190] sourceType="module"
```

## prints {"mode":"copy"}: code

```
;                                                 
;                                        
;                                            
;                                                 

```

## prints {"typescript":true,"mode":"beautify"}: code

```
declare function rest(...values: string[]): void;
declare function eval(code: string): any;
declare function named(static: string): void;
declare class Signatures {
  static #open(): void;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
declare function rest(...values:string[]):void;declare function eval(code:string):any;declare function named(static:string):void;declare class Signatures{static#open():void}
```
