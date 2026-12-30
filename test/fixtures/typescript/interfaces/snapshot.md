## blanks: code

```
;                
           
           
 
;                                             
                     
               
                
                                     
                        
                        
                            
                    
                         
                         
 
;                 
;                             
         
          
 
;                                  
const after = 1;

```

## tokenizes: tokens

```
;[0,1] ;[44,45] ;[338,339] ;[357,358] ;[411,412] const[447,452] name[453,458] =[459,460] num[461,462] ;[462,463] end=464
```

## parses: tree

```
Program[0,464] sourceType="module"
  body: VariableDeclaration[447,463] kind="const"
    declarations: VariableDeclarator[453,462]
      id: Identifier[453,458] name="after"
      init: Literal[461,462] value=1 raw="1"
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
const after = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,464] sourceType="module"
  body[0]: TSInterfaceDeclaration[0,43]
    id: Identifier[10,15] name="Point"
    body: TSInterfaceBody[16,43]
      body[0]: TSPropertySignature[19,29]
        key: Identifier[19,20] name="x"
        typeAnnotation: TSTypeAnnotation[20,28]
          typeAnnotation: TSNumberKeyword[22,28]
      body[1]: TSPropertySignature[31,41]
        key: Identifier[31,32] name="y"
        typeAnnotation: TSTypeAnnotation[32,40]
          typeAnnotation: TSNumberKeyword[34,40]
  body[1]: TSInterfaceDeclaration[44,337]
    id: Identifier[54,59] name="Shape"
    extends[0]: TSInterfaceHeritage[68,73]
      expression: Identifier[68,73] name="Point"
    extends[1]: TSInterfaceHeritage[75,88]
      expression: Identifier[75,80] name="Named"
      typeArguments: TSTypeParameterInstantiation[80,88]
        params: TSStringKeyword[81,87]
    body: TSInterfaceBody[89,337]
      body[0]: TSPropertySignature[92,112] readonly
        key: Identifier[101,103] name="id"
        typeAnnotation: TSTypeAnnotation[103,111]
          typeAnnotation: TSStringKeyword[105,111]
      body[1]: TSPropertySignature[114,128] optional
        key: Identifier[114,118] name="name"
        typeAnnotation: TSTypeAnnotation[119,127]
          typeAnnotation: TSStringKeyword[121,127]
      body[2]: TSMethodSignature[130,145] kind="method"
        key: Identifier[130,134] name="area"
        returnType: TSTypeAnnotation[136,144]
          typeAnnotation: TSNumberKeyword[138,144]
      body[3]: TSMethodSignature[147,183] optional kind="method"
        key: Identifier[147,151] name="move"
        params[0]: Identifier[153,163] name="dx"
          typeAnnotation: TSTypeAnnotation[155,163]
            typeAnnotation: TSNumberKeyword[157,163]
        params[1]: Identifier[165,175] name="dy"
          typeAnnotation: TSTypeAnnotation[167,175]
            typeAnnotation: TSNumberKeyword[169,175]
        returnType: TSTypeAnnotation[176,182]
          typeAnnotation: TSVoidKeyword[178,182]
      body[4]: TSIndexSignature[185,208]
        parameters: Identifier[186,197] name="key"
          typeAnnotation: TSTypeAnnotation[189,197]
            typeAnnotation: TSStringKeyword[191,197]
        typeAnnotation: TSTypeAnnotation[198,207]
          typeAnnotation: TSUnknownKeyword[200,207]
      body[5]: TSCallSignatureDeclaration[210,233]
        params: Identifier[211,223] name="call"
          typeAnnotation: TSTypeAnnotation[215,223]
            typeAnnotation: TSNumberKeyword[217,223]
        returnType: TSTypeAnnotation[224,232]
          typeAnnotation: TSStringKeyword[226,232]
      body[6]: TSConstructSignatureDeclaration[235,262]
        params: Identifier[240,253] name="value"
          typeAnnotation: TSTypeAnnotation[245,253]
            typeAnnotation: TSStringKeyword[247,253]
        returnType: TSTypeAnnotation[254,261]
          typeAnnotation: TSTypeReference[256,261]
            typeName: Identifier[256,261] name="Shape"
      body[7]: TSMethodSignature[264,283] kind="get"
        key: Identifier[268,272] name="size"
        returnType: TSTypeAnnotation[274,282]
          typeAnnotation: TSNumberKeyword[276,282]
      body[8]: TSMethodSignature[285,309] kind="set"
        key: Identifier[289,293] name="size"
        params: Identifier[294,307] name="value"
          typeAnnotation: TSTypeAnnotation[299,307]
            typeAnnotation: TSNumberKeyword[301,307]
      body[9]: TSMethodSignature[311,335] kind="method"
        key: Identifier[311,318] name="generic"
        typeParameters: TSTypeParameterDeclaration[318,321]
          params: TSTypeParameter[319,320]
            name: Identifier[319,320] name="T"
        params: Identifier[322,330] name="value"
          typeAnnotation: TSTypeAnnotation[327,330]
            typeAnnotation: TSTypeReference[329,330]
              typeName: Identifier[329,330] name="T"
        returnType: TSTypeAnnotation[331,334]
          typeAnnotation: TSTypeReference[333,334]
            typeName: Identifier[333,334] name="T"
  body[2]: TSInterfaceDeclaration[338,356]
    id: Identifier[348,353] name="Empty"
    body: TSInterfaceBody[354,356]
  body[3]: ExportNamedDeclaration[357,410] exportKind="type"
    declaration: TSInterfaceDeclaration[364,410]
      id: Identifier[374,382] name="Exported"
      typeParameters: TSTypeParameterDeclaration[382,385]
        params: TSTypeParameter[383,384]
          name: Identifier[383,384] name="T"
      body: TSInterfaceBody[386,410]
        body[0]: TSPropertySignature[389,397]
          key: Identifier[389,394] name="value"
          typeAnnotation: TSTypeAnnotation[394,397]
            typeAnnotation: TSTypeReference[396,397]
              typeName: Identifier[396,397] name="T"
        body[1]: TSPropertySignature[399,408]
          key: Identifier[399,404] name="other"
          typeAnnotation: TSTypeAnnotation[404,407]
            typeAnnotation: TSTypeReference[406,407]
              typeName: Identifier[406,407] name="T"
  body[4]: ExportDefaultDeclaration[411,446] exportKind="value"
    declaration: TSInterfaceDeclaration[426,446]
      id: Identifier[436,443] name="Default"
      body: TSInterfaceBody[444,446]
  body[5]: VariableDeclaration[447,463] kind="const"
    declarations: VariableDeclarator[453,462]
      id: Identifier[453,458] name="after"
      init: Literal[461,462] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
interface Point {
  x: number;
  y: number;
}
interface Shape extends Point, Named<string> {
  readonly id: string;
  name?: string;
  area(): number;
  move?(dx: number, dy: number): void;
  [key: string]: unknown;
  (call: number): string;
  new (value: string): Shape;
  get size(): number;
  set size(value: number);
  generic<T>(value: T): T;
}
interface Empty {}
export interface Exported<T> {
  value: T;
  other: T;
}
export default interface Default {}
const after = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
interface Point{x:number;y:number}interface Shape extends Point,Named<string>{readonly id:string;name?:string;area():number;move?(dx:number,dy:number):void;[key:string]:unknown;(call:number):string;new(value:string):Shape;get size():number;set size(value:number);generic<T>(value:T):T}interface Empty{}export interface Exported<T>{value:T;other:T}export default interface Default{}const after=1;
```
