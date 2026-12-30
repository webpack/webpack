## blanks: code

```
;                             
;                                          
;                       
;                                            
;                                
;                                                          
                
             
 
;                                        
;                                
;                                        
;                              
                     
 
;                         
                            
 
;                          
;               
                   
                 
  
 
;                                     
;                                                
const after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[31,32] ;[75,76] ;[100,101] ;[146,147] ;[180,181] ;[273,274] ;[315,316] ;[349,350] ;[391,392] ;[447,448] ;[505,506] ;[533,534] ;[593,594] ;[632,633] const[682,687] name[688,693] =[694,695] num[696,697] ;[697,698] end=699
```

## parses: tree

```
Program[0,699] sourceType="module"
  body: VariableDeclaration[682,698] kind="const"
    declarations: VariableDeclarator[688,697]
      id: Identifier[688,693] name="after"
      init: Literal[696,697] value=1 raw="1"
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
;                       
;                                            
;                                
;                                                          
                
             
 
;                                        
;                                
;                                        
;                              
                     
 
;                         
                            
 
;                          
;               
                   
                 
  
 
;                                     
;                                                
const after = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,699] sourceType="module"
  body[0]: VariableDeclaration[0,30] declare kind="const"
    declarations: VariableDeclarator[14,29]
      id: Identifier[14,29] name="version"
        typeAnnotation: TSTypeAnnotation[21,29]
          typeAnnotation: TSStringKeyword[23,29]
  body[1]: VariableDeclaration[31,74] declare kind="let"
    declarations[0]: VariableDeclarator[43,58]
      id: Identifier[43,58] name="mutable"
        typeAnnotation: TSTypeAnnotation[50,58]
          typeAnnotation: TSNumberKeyword[52,58]
    declarations[1]: VariableDeclarator[60,73]
      id: Identifier[60,73] name="other"
        typeAnnotation: TSTypeAnnotation[65,73]
          typeAnnotation: TSStringKeyword[67,73]
  body[2]: VariableDeclaration[75,99] declare kind="var"
    declarations: VariableDeclarator[87,98]
      id: Identifier[87,98] name="legacy"
        typeAnnotation: TSTypeAnnotation[93,98]
          typeAnnotation: TSAnyKeyword[95,98]
  body[3]: TSDeclareFunction[100,145] declare
    id: Identifier[117,123] name="helper"
    params: Identifier[124,137] name="value"
      typeAnnotation: TSTypeAnnotation[129,137]
        typeAnnotation: TSStringKeyword[131,137]
    returnType: TSTypeAnnotation[138,144]
      typeAnnotation: TSVoidKeyword[140,144]
  body[4]: TSDeclareFunction[146,179] declare
    id: Identifier[163,171] name="overload"
    returnType: TSTypeAnnotation[173,179]
      typeAnnotation: TSVoidKeyword[175,179]
  body[5]: ClassDeclaration[180,272] declare
    id: Identifier[194,201] name="Ambient"
    typeParameters: TSTypeParameterDeclaration[201,204]
      params: TSTypeParameter[202,203]
        name: Identifier[202,203] name="T"
    superClass: Identifier[213,217] name="Base"
    superTypeArguments: TSTypeParameterInstantiation[217,220]
      params: TSTypeReference[218,219]
        typeName: Identifier[218,219] name="T"
    implements: TSClassImplements[232,237]
      expression: Identifier[232,237] name="Thing"
    body: ClassBody[238,272]
      body[0]: MethodDefinition[241,256] kind="method"
        key: Identifier[241,247] name="method"
        value: TSEmptyBodyFunctionExpression[247,256]
          returnType: TSTypeAnnotation[249,255]
            typeAnnotation: TSVoidKeyword[251,255]
      body[1]: PropertyDefinition[258,270]
        key: Identifier[258,266] name="property"
        typeAnnotation: TSTypeAnnotation[266,269]
          typeAnnotation: TSTypeReference[268,269]
            typeName: Identifier[268,269] name="T"
  body[6]: ClassDeclaration[273,314] declare abstract
    id: Identifier[296,311] name="AbstractAmbient"
    body: ClassBody[312,314]
  body[7]: TSEnumDeclaration[315,348] declare
    id: Identifier[328,339] name="AmbientEnum"
    body: TSEnumBody[340,348]
      members[0]: TSEnumMember[342,343]
        id: Identifier[342,343] name="A"
      members[1]: TSEnumMember[345,346]
        id: Identifier[345,346] name="B"
  body[8]: TSEnumDeclaration[349,390] declare const
    id: Identifier[368,384] name="AmbientConstEnum"
    body: TSEnumBody[385,390]
      members: TSEnumMember[387,388]
        id: Identifier[387,388] name="C"
  body[9]: TSModuleDeclaration[391,446] declare kind="namespace"
    id: TSQualifiedName[409,420]
      left: Identifier[409,414] name="Space"
      right: Identifier[415,420] name="Inner"
    body: TSModuleBlock[421,446]
      body: VariableDeclaration[424,444] kind="const"
        declarations: VariableDeclarator[430,443]
          id: Identifier[430,443] name="value"
            typeAnnotation: TSTypeAnnotation[435,443]
              typeAnnotation: TSNumberKeyword[437,443]
  body[10]: TSModuleDeclaration[447,504] declare kind="module"
    id: Literal[462,471] value="virtual" raw="\"virtual\""
    body: TSModuleBlock[472,504]
      body: ExportNamedDeclaration[475,502] exportKind="value"
        declaration: VariableDeclaration[482,502] kind="const"
          declarations: VariableDeclarator[488,501]
            id: Identifier[488,501] name="value"
              typeAnnotation: TSTypeAnnotation[493,501]
                typeAnnotation: TSNumberKeyword[495,501]
  body[11]: TSModuleDeclaration[505,532] declare kind="module"
    id: Literal[520,531] value="shorthand" raw="\"shorthand\""
  body[12]: TSModuleDeclaration[533,592] declare global kind="global"
    id: Identifier[541,547] name="global"
    body: TSModuleBlock[548,592]
      body: TSInterfaceDeclaration[551,590]
        id: Identifier[561,567] name="Window"
        body: TSInterfaceBody[568,590]
          body: TSPropertySignature[572,587]
            key: Identifier[572,578] name="custom"
            typeAnnotation: TSTypeAnnotation[578,586]
              typeAnnotation: TSStringKeyword[580,586]
  body[13]: ExportNamedDeclaration[593,631] exportKind="type"
    declaration: VariableDeclaration[600,631] declare kind="const"
      declarations: VariableDeclarator[614,630]
        id: Identifier[614,630] name="exported"
          typeAnnotation: TSTypeAnnotation[622,630]
            typeAnnotation: TSNumberKeyword[624,630]
  body[14]: ExportNamedDeclaration[632,681] exportKind="type"
    declaration: TSDeclareFunction[639,681] declare
      id: Identifier[656,672] name="exportedFunction"
      returnType: TSTypeAnnotation[674,680]
        typeAnnotation: TSVoidKeyword[676,680]
  body[15]: VariableDeclaration[682,698] kind="const"
    declarations: VariableDeclarator[688,697]
      id: Identifier[688,693] name="after"
      init: Literal[696,697] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
declare const version: string;
declare let mutable: number, other: string;
declare var legacy: any;
declare function helper(value: string): void;
declare function overload(): void;
declare class Ambient<T> extends Base<T> implements Thing {
  method(): void;
  property: T;
}
declare abstract class AbstractAmbient {}
declare enum AmbientEnum {
  A,
  B,
}
declare const enum AmbientConstEnum {
  C,
}
declare namespace Space.Inner {
  const value: number;
}
declare module "virtual" {
  export const value: number;
}
declare module "shorthand";
declare global {
  interface Window {
    custom: string;
  }
}
export declare const exported: number;
export declare function exportedFunction(): void;
const after = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
declare const version:string;declare let mutable:number,other:string;declare var legacy:any;declare function helper(value:string):void;declare function overload():void;declare class Ambient<T>extends Base<T>implements Thing{method():void;property:T}declare abstract class AbstractAmbient{}declare enum AmbientEnum{A,B}declare const enum AmbientConstEnum{C}declare namespace Space.Inner{const value:number}declare module"virtual"{export const value:number}declare module"shorthand";declare global{interface Window{custom:string}}export declare const exported:number;export declare function exportedFunction():void;const after=1;
```
