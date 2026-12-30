## blanks: code

```
;                                     
;                                    
function parse(value         )         {
	return Number(value);
}
;                                
export function exported(value         ) {}
;                                                   
;                                     
async function later() {}

```

## tokenizes: tokens

```
;[0,1] ;[39,40] function[77,85] name[86,91] ([91,92] name[92,97] )[106,107] {[116,117] return[119,125] name[126,132] ([132,133] name[133,138] )[138,139] ;[139,140] }[141,142] ;[143,144] export[177,183] function[184,192] name[193,201] ([201,202] name[202,207] )[216,217] {[218,219] }[219,220] ;[221,222] ;[274,275] name[313,318] function[319,327] name[328,333] ([333,334] )[334,335] {[336,337] }[337,338] end=339
```

## parses: tree

```
Program[0,339] sourceType="module"
  body[0]: FunctionDeclaration[77,142]
    id: Identifier[86,91] name="parse"
    params: Identifier[92,97] name="value"
    body: BlockStatement[116,142]
      body: ReturnStatement[119,140]
        argument: CallExpression[126,139]
          callee: Identifier[126,132] name="Number"
          arguments: Identifier[133,138] name="value"
  body[1]: ExportNamedDeclaration[177,220]
    declaration: FunctionDeclaration[184,220]
      id: Identifier[193,201] name="exported"
      params: Identifier[202,207] name="value"
      body: BlockStatement[218,220]
  body[2]: FunctionDeclaration[313,338] async
    id: Identifier[328,333] name="later"
    body: BlockStatement[336,338]
```

## prints {"mode":"beautify"}: code

```
function parse(value) {
  return Number(value);
}
export function exported(value) {}
async function later() {}
```

## prints {"mode":"minify"}: code

```
function parse(value){return Number(value)}export function exported(value){}async function later(){}
```

## prints {"mode":"copy"}: code

```
;                                     
;                                    
function parse(value         )         {
	return Number(value);
}
;                                
export function exported(value         ) {}
;                                                   
;                                     
async function later() {}

```

## writes TypeScript's nodes: tree

```
Program[0,339] sourceType="module"
  body[0]: TSDeclareFunction[0,38]
    id: Identifier[9,14] name="parse"
    params: Identifier[15,28] name="value"
      typeAnnotation: TSTypeAnnotation[20,28]
        typeAnnotation: TSStringKeyword[22,28]
    returnType: TSTypeAnnotation[29,37]
      typeAnnotation: TSNumberKeyword[31,37]
  body[1]: TSDeclareFunction[39,76]
    id: Identifier[48,53] name="parse"
    params: Identifier[54,67] name="value"
      typeAnnotation: TSTypeAnnotation[59,67]
        typeAnnotation: TSNumberKeyword[61,67]
    returnType: TSTypeAnnotation[68,76]
      typeAnnotation: TSNumberKeyword[70,76]
  body[2]: FunctionDeclaration[77,142]
    id: Identifier[86,91] name="parse"
    params: Identifier[92,106] name="value"
      typeAnnotation: TSTypeAnnotation[97,106]
        typeAnnotation: TSUnknownKeyword[99,106]
    returnType: TSTypeAnnotation[107,115]
      typeAnnotation: TSNumberKeyword[109,115]
    body: BlockStatement[116,142]
      body: ReturnStatement[119,140]
        argument: CallExpression[126,139]
          callee: Identifier[126,132] name="Number"
          arguments: Identifier[133,138] name="value"
  body[3]: ExportNamedDeclaration[143,176] exportKind="value"
    declaration: TSDeclareFunction[150,176]
      id: Identifier[159,167] name="exported"
      returnType: TSTypeAnnotation[169,175]
        typeAnnotation: TSVoidKeyword[171,175]
  body[4]: ExportNamedDeclaration[177,220] exportKind="value"
    declaration: FunctionDeclaration[184,220]
      id: Identifier[193,201] name="exported"
      params: Identifier[202,216] name="value" optional
        typeAnnotation: TSTypeAnnotation[208,216]
          typeAnnotation: TSStringKeyword[210,216]
      body: BlockStatement[218,220]
  body[5]: ExportDefaultDeclaration[221,273] exportKind="value"
    declaration: TSDeclareFunction[236,273]
      id: Identifier[245,255] name="overloaded"
      params: Identifier[256,265] name="a"
        typeAnnotation: TSTypeAnnotation[257,265]
          typeAnnotation: TSStringKeyword[259,265]
      returnType: TSTypeAnnotation[266,272]
        typeAnnotation: TSVoidKeyword[268,272]
  body[6]: TSDeclareFunction[274,312] async
    id: Identifier[289,294] name="later"
    returnType: TSTypeAnnotation[296,311]
      typeAnnotation: TSTypeReference[298,311]
        typeName: Identifier[298,305] name="Promise"
        typeArguments: TSTypeParameterInstantiation[305,311]
          params: TSVoidKeyword[306,310]
  body[7]: FunctionDeclaration[313,338] async
    id: Identifier[328,333] name="later"
    body: BlockStatement[336,338]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
function parse(value: string): number;
function parse(value: number): number;
function parse(value: unknown): number {
  return Number(value);
}
export function exported(): void;
export function exported(value?: string) {}
export default function overloaded(a: string): void;
async function later(): Promise<void>;
async function later() {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
function parse(value:string):number;function parse(value:number):number;function parse(value:unknown):number{return Number(value)}export function exported():void;export function exported(value?:string){}export default function overloaded(a:string):void;async function later():Promise<void>;async function later(){}
```
