## blanks: code

```
let shape   
                     
               
               
                           
                        
                        
                             
                    
                         
             
            
                    
  = {};
let mapped                         ;
let empty     = {};

```

## tokenizes: tokens

```
name[0,3] name[4,9] =[272,273] {[274,275] }[275,276] ;[276,277] name[278,281] name[282,288] ;[313,314] name[315,318] name[319,324] =[329,330] {[331,332] }[332,333] ;[333,334] end=335
```

## parses: tree

```
Program[0,335] sourceType="module"
  body[0]: VariableDeclaration[0,277] kind="let"
    declarations: VariableDeclarator[4,276]
      id: Identifier[4,9] name="shape"
      init: ObjectExpression[274,276]
  body[1]: VariableDeclaration[278,314] kind="let"
    declarations: VariableDeclarator[282,288]
      id: Identifier[282,288] name="mapped"
  body[2]: VariableDeclaration[315,334] kind="let"
    declarations: VariableDeclarator[319,333]
      id: Identifier[319,324] name="empty"
      init: ObjectExpression[331,333]
```

## prints {"mode":"beautify"}: code

```
let shape = {};
let mapped;
let empty = {};
```

## prints {"mode":"minify"}: code

```
let shape={};let mapped;let empty={};
```

## prints {"mode":"copy"}: code

```
let shape   
                     
               
               
                           
                        
                        
                             
                    
                         
             
            
                    
  = {};
let mapped                         ;
let empty     = {};

```

## writes TypeScript's nodes: tree

```
Program[0,335] sourceType="module"
  body[0]: VariableDeclaration[0,277] kind="let"
    declarations: VariableDeclarator[4,276]
      id: Identifier[4,271] name="shape"
        typeAnnotation: TSTypeAnnotation[9,271]
          typeAnnotation: TSTypeLiteral[11,271]
            members[0]: TSPropertySignature[14,34] readonly
              key: Identifier[23,25] name="id"
              typeAnnotation: TSTypeAnnotation[25,33]
                typeAnnotation: TSStringKeyword[27,33]
            members[1]: TSPropertySignature[36,50] optional
              key: Identifier[36,40] name="name"
              typeAnnotation: TSTypeAnnotation[41,49]
                typeAnnotation: TSStringKeyword[43,49]
            members[2]: TSMethodSignature[52,66] kind="method"
              key: Identifier[52,58] name="method"
              returnType: TSTypeAnnotation[60,66]
                typeAnnotation: TSVoidKeyword[62,66]
            members[3]: TSMethodSignature[68,94] optional kind="method"
              key: Identifier[68,76] name="optional"
              typeParameters: TSTypeParameterDeclaration[77,80]
                params: TSTypeParameter[78,79]
                  name: Identifier[78,79] name="T"
              params: Identifier[81,89] name="value"
                typeAnnotation: TSTypeAnnotation[86,89]
                  typeAnnotation: TSTypeReference[88,89]
                    typeName: Identifier[88,89] name="T"
              returnType: TSTypeAnnotation[90,93]
                typeAnnotation: TSTypeReference[92,93]
                  typeName: Identifier[92,93] name="T"
            members[4]: TSIndexSignature[96,119]
              parameters: Identifier[97,108] name="key"
                typeAnnotation: TSTypeAnnotation[100,108]
                  typeAnnotation: TSStringKeyword[102,108]
              typeAnnotation: TSTypeAnnotation[109,118]
                typeAnnotation: TSUnknownKeyword[111,118]
            members[5]: TSCallSignatureDeclaration[121,144]
              params: Identifier[122,134] name="call"
                typeAnnotation: TSTypeAnnotation[126,134]
                  typeAnnotation: TSNumberKeyword[128,134]
              returnType: TSTypeAnnotation[135,143]
                typeAnnotation: TSStringKeyword[137,143]
            members[6]: TSConstructSignatureDeclaration[146,174]
              params: Identifier[151,164] name="value"
                typeAnnotation: TSTypeAnnotation[156,164]
                  typeAnnotation: TSStringKeyword[158,164]
              returnType: TSTypeAnnotation[165,173]
                typeAnnotation: TSObjectKeyword[167,173]
            members[7]: TSMethodSignature[176,195] kind="get"
              key: Identifier[180,184] name="size"
              returnType: TSTypeAnnotation[186,194]
                typeAnnotation: TSNumberKeyword[188,194]
            members[8]: TSMethodSignature[197,221] kind="set"
              key: Identifier[201,205] name="size"
              params: Identifier[206,219] name="value"
                typeAnnotation: TSTypeAnnotation[211,219]
                  typeAnnotation: TSNumberKeyword[213,219]
            members[9]: TSPropertySignature[223,235]
              key: Literal[223,231] value="quoted" raw="\"quoted\""
              typeAnnotation: TSTypeAnnotation[231,234]
                typeAnnotation: TSLiteralType[233,234]
                  literal: Literal[233,234] value=1 raw="1"
            members[10]: TSPropertySignature[237,248]
              key: Literal[237,239] value=42 raw="42"
              typeAnnotation: TSTypeAnnotation[239,247]
                typeAnnotation: TSNumberKeyword[241,247]
            members[11]: TSPropertySignature[250,269] computed
              key: Identifier[251,259] name="computed"
              typeAnnotation: TSTypeAnnotation[260,268]
                typeAnnotation: TSStringKeyword[262,268]
      init: ObjectExpression[274,276]
  body[1]: VariableDeclaration[278,314] kind="let"
    declarations: VariableDeclarator[282,313]
      id: Identifier[282,313] name="mapped"
        typeAnnotation: TSTypeAnnotation[288,313]
          typeAnnotation: TSMappedType[290,313]
            key: Identifier[293,294] name="K"
            constraint: TSUnionType[298,307]
              types[0]: TSLiteralType[298,301]
                literal: Literal[298,301] value="a" raw="\"a\""
              types[1]: TSLiteralType[304,307]
                literal: Literal[304,307] value="b" raw="\"b\""
            typeAnnotation: TSTypeReference[310,311]
              typeName: Identifier[310,311] name="K"
  body[2]: VariableDeclaration[315,334] kind="let"
    declarations: VariableDeclarator[319,333]
      id: Identifier[319,328] name="empty"
        typeAnnotation: TSTypeAnnotation[324,328]
          typeAnnotation: TSTypeLiteral[326,328]
      init: ObjectExpression[331,333]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let shape: {
  readonly id: string;
  name?: string;
  method(): void;
  optional?<T>(value: T): T;
  [key: string]: unknown;
  (call: number): string;
  new (value: string): object;
  get size(): number;
  set size(value: number);
  quoted: 1;
  42: number;
  [computed]: string;
} = {};
let mapped: { [K in "a" | "b"]: K };
let empty: {} = {};
```

## prints {"typescript":true,"mode":"minify"}: code

```
let shape:{readonly id:string;name?:string;method():void;optional?<T>(value:T):T;[key:string]:unknown;(call:number):string;new(value:string):object;get size():number;set size(value:number);quoted:1;42:number;[computed]:string}={};let mapped:{[K in"a"|"b"]:K};let empty:{}={};
```
