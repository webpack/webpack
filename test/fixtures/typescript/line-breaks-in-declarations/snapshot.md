## blanks: code

```
;                         
                           
;                            
                             
;           
    
;            
         
class G {
	;     
                
	;     
                         
	readonly
	;              
}
;                    
      
class J                
    {}
const m = a   
             ;
const n = a     
     
                
       ;
const o = p  
     
       ;
;     
                    
;     
                    
;     
           
;     
              
;     
                        
;                  
  

```

## writes TypeScript's nodes: tree

```
Program[0,575] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,54]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSConditionalType[9,53]
      checkType: TSTypeReference[9,10]
        typeName: Identifier[9,10] name="B"
      extendsType: TSInferType[19,41]
        typeParameter: TSTypeParameter[25,41]
          name: Identifier[25,26] name="U"
          constraint: TSStringKeyword[35,41]
      trueType: TSTypeReference[44,45]
        typeName: Identifier[44,45] name="U"
      falseType: TSNeverKeyword[48,53]
  body[1]: TSTypeAliasDeclaration[55,114]
    id: Identifier[60,61] name="C"
    typeAnnotation: TSConditionalType[64,113]
      checkType: TSTypeReference[64,65]
        typeName: Identifier[64,65] name="B"
      extendsType: TSTemplateLiteralType[74,101]
        quasis[0]: TemplateElement[75,75] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[100,100] value={"raw":"","cooked":""} tail
        types: TSInferType[77,99]
          typeParameter: TSTypeParameter[83,99]
            name: Identifier[83,84] name="D"
            constraint: TSNumberKeyword[93,99]
      trueType: TSTypeReference[104,105]
        typeName: Identifier[104,105] name="D"
      falseType: TSNeverKeyword[108,113]
  body[2]: TSEnumDeclaration[115,132] declare
    id: Identifier[128,129] name="E"
    body: TSEnumBody[130,132]
  body[3]: TSEnumDeclaration[133,156] declare const
    id: Identifier[152,153] name="F"
    body: TSEnumBody[154,156]
  body[4]: ClassDeclaration[157,254]
    id: Identifier[163,164] name="G"
    body: ClassBody[165,254]
      body[0]: TSIndexSignature[168,191] static
        parameters: Identifier[177,186] name="a"
          typeAnnotation: TSTypeAnnotation[178,186]
            typeAnnotation: TSStringKeyword[180,186]
        typeAnnotation: TSTypeAnnotation[187,190]
          typeAnnotation: TSTypeReference[189,190]
            typeName: Identifier[189,190] name="B"
      body[1]: TSIndexSignature[193,225] static readonly
        parameters: Identifier[211,220] name="a"
          typeAnnotation: TSTypeAnnotation[212,220]
            typeAnnotation: TSNumberKeyword[214,220]
        typeAnnotation: TSTypeAnnotation[221,224]
          typeAnnotation: TSTypeReference[223,224]
            typeName: Identifier[223,224] name="B"
      body[2]: PropertyDefinition[227,235]
        key: Identifier[227,235] name="readonly"
      body[3]: TSIndexSignature[237,252]
        parameters: Identifier[238,247] name="a"
          typeAnnotation: TSTypeAnnotation[239,247]
            typeAnnotation: TSStringKeyword[241,247]
        typeAnnotation: TSTypeAnnotation[248,251]
          typeAnnotation: TSTypeReference[250,251]
            typeName: Identifier[250,251] name="B"
  body[5]: TSInterfaceDeclaration[255,283]
    id: Identifier[265,266] name="H"
    extends: TSInterfaceHeritage[275,280]
      expression: Identifier[275,276] name="I"
      typeArguments: TSTypeParameterInstantiation[277,280]
        params: TSTypeReference[278,279]
          typeName: Identifier[278,279] name="B"
    body: TSInterfaceBody[281,283]
  body[6]: ClassDeclaration[284,314]
    id: Identifier[290,291] name="J"
    implements[0]: TSClassImplements[303,304]
      expression: Identifier[303,304] name="K"
    implements[1]: TSClassImplements[306,311]
      expression: Identifier[306,307] name="L"
      typeArguments: TSTypeParameterInstantiation[308,311]
        params: TSTypeReference[309,310]
          typeName: Identifier[309,310] name="B"
    body: ClassBody[312,314]
  body[7]: VariableDeclaration[315,344] kind="const"
    declarations: VariableDeclarator[321,343]
      id: Identifier[321,322] name="m"
      init: TSAsExpression[325,343]
        expression: TSAsExpression[325,338]
          expression: Identifier[325,326] name="a"
          typeAnnotation: TSUnknownKeyword[331,338]
        typeAnnotation: TSTypeReference[342,343]
          typeName: Identifier[342,343] name="B"
  body[8]: VariableDeclaration[345,393] kind="const"
    declarations: VariableDeclarator[351,392]
      id: Identifier[351,352] name="n"
      init: TSAsExpression[355,392]
        expression: TSSatisfiesExpression[355,387]
          expression: TSAsExpression[355,374]
            expression: TSAsExpression[355,369]
              expression: Identifier[355,356] name="a"
              typeAnnotation: TSTypeLiteral[360,369]
                members: TSPropertySignature[363,367]
                  key: Identifier[363,364] name="b"
                  typeAnnotation: TSTypeAnnotation[364,367]
                    typeAnnotation: TSTypeReference[366,367]
                      typeName: Identifier[366,367] name="B"
            typeAnnotation: TSTypeReference[373,374]
              typeName: Identifier[373,374] name="B"
          typeAnnotation: TSTypeReference[386,387]
            typeName: Identifier[386,387] name="C"
        typeAnnotation: TSTypeReference[391,392]
          typeName: Identifier[391,392] name="D"
  body[9]: VariableDeclaration[394,422] kind="const"
    declarations: VariableDeclarator[400,421]
      id: Identifier[400,401] name="o"
      init: TSAsExpression[404,421]
        expression: TSInstantiationExpression[404,416]
          expression: Identifier[404,405] name="p"
          typeArguments: TSTypeParameterInstantiation[405,416]
            params: TSTypeLiteral[406,415]
              members: TSPropertySignature[409,413]
                key: Identifier[409,410] name="a"
                typeAnnotation: TSTypeAnnotation[410,413]
                  typeAnnotation: TSTypeReference[412,413]
                    typeName: Identifier[412,413] name="B"
        typeAnnotation: TSTypeReference[420,421]
          typeName: Identifier[420,421] name="B"
  body[10]: ImportDeclaration[423,450] importKind="type"
    specifiers: ImportSpecifier[437,438] importKind="value"
      imported: Identifier[437,438] name="P"
      local: Identifier[437,438] name="P"
    source: Literal[446,449] value="a" raw="\"a\""
  body[11]: ExportNamedDeclaration[451,478] exportKind="type"
    specifiers: ExportSpecifier[465,466] exportKind="value"
      local: Identifier[465,466] name="R"
      exported: Identifier[465,466] name="R"
    source: Literal[474,477] value="a" raw="\"a\""
  body[12]: ExportNamedDeclaration[479,497] exportKind="type"
    declaration: TSTypeAliasDeclaration[486,497]
      id: Identifier[491,492] name="S"
      typeAnnotation: TSTypeReference[495,496]
        typeName: Identifier[495,496] name="B"
  body[13]: ExportNamedDeclaration[498,519] exportKind="type"
    declaration: TSInterfaceDeclaration[505,519]
      id: Identifier[515,516] name="T"
      body: TSInterfaceBody[517,519]
  body[14]: ExportNamedDeclaration[520,551] exportKind="type"
    declaration: TSDeclareFunction[527,551] declare
      id: Identifier[544,545] name="u"
      returnType: TSTypeAnnotation[547,550]
        typeAnnotation: TSTypeReference[549,550]
          typeName: Identifier[549,550] name="B"
  body[15]: VariableDeclaration[552,574] declare kind="const"
    declarations: VariableDeclarator[566,573]
      id: Identifier[566,567] name="v"
      init: UnaryExpression[570,573] prefix operator="-"
        argument: Literal[572,573] value=1 raw="1"
```

## tokenizes: tokens

```
;[0,1] ;[55,56] ;[115,116] ;[133,134] class[157,162] name[163,164] {[165,166] ;[168,169] ;[193,194] name[227,235] ;[237,238] }[253,254] ;[255,256] class[284,289] name[290,291] {[312,313] }[313,314] const[315,320] name[321,322] =[323,324] name[325,326] ;[343,344] const[345,350] name[351,352] =[353,354] name[355,356] ;[392,393] const[394,399] name[400,401] =[402,403] name[404,405] ;[421,422] ;[423,424] ;[451,452] ;[479,480] ;[498,499] ;[520,521] ;[552,553] end=575
```

## parses: tree

```
Program[0,575] sourceType="module"
  body[0]: ClassDeclaration[157,254]
    id: Identifier[163,164] name="G"
    body: ClassBody[165,254]
      body: PropertyDefinition[227,235]
        key: Identifier[227,235] name="readonly"
  body[1]: ClassDeclaration[284,314]
    id: Identifier[290,291] name="J"
    body: ClassBody[312,314]
  body[2]: VariableDeclaration[315,344] kind="const"
    declarations: VariableDeclarator[321,326]
      id: Identifier[321,322] name="m"
      init: Identifier[325,326] name="a"
  body[3]: VariableDeclaration[345,393] kind="const"
    declarations: VariableDeclarator[351,356]
      id: Identifier[351,352] name="n"
      init: Identifier[355,356] name="a"
  body[4]: VariableDeclaration[394,422] kind="const"
    declarations: VariableDeclarator[400,405]
      id: Identifier[400,401] name="o"
      init: Identifier[404,405] name="p"
```

## prints {"mode":"beautify"}: code

```
class G {
  readonly;
}

class J {}
const m = a;
const n = a;
const o = p;
```

## prints {"mode":"minify"}: code

```
class G{readonly}class J{}const m=a;const n=a;const o=p;
```

## prints {"mode":"copy"}: code

```
;                         
                           
;                            
                             
;           
    
;            
         
class G {
	;     
                
	;     
                         
	readonly
	;              
}
;                    
      
class J                
    {}
const m = a   
             ;
const n = a     
     
                
       ;
const o = p  
     
       ;
;     
                    
;     
                    
;     
           
;     
              
;     
                        
;                  
  

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = B extends infer U extends string ? U : never;
type C = B extends `${infer D extends number}` ? D : never;
declare enum E {}
declare const enum F {}
class G {
  static [a: string]: B;
  static readonly [a: number]: B;
  readonly;
  [a: string]: B;
}
interface H extends I<B> {}
class J implements K, L<B> {}
const m = a as unknown as B;
const n =
  a as {
    b: B;
  } as B satisfies C as D;
const o =
  p<{
    a: B;
  }> as B;
import type { P } from "a";
export type { R } from "a";
export type S = B;
export interface T {}
export declare function u(): B;
declare const v = -1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=B extends infer U extends string?U:never;type C=B extends`${infer D extends number}`?D:never;declare enum E{}declare const enum F{}class G{static[a:string]:B;static readonly[a:number]:B;readonly;[a:string]:B}interface H extends I<B>{}class J implements K,L<B>{}const m=a as unknown as B;const n=a as{b:B}as B satisfies C as D;const o=p<{a:B}>as B;import type{P}from"a";export type{R}from"a";export type S=B;export interface T{}export declare function u():B;declare const v=-1;
```
